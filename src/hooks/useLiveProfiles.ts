import { useEffect, useState } from 'react';
import {
  GITHUB_CONTRIBUTION_FALLBACK,
  GITHUB_FALLBACK_REPOS,
  GITHUB_TOTAL_LAST_YEAR,
  LEETCODE_ACTIVE_DAYS,
  LEETCODE_CONTRIBUTION_FALLBACK,
  LEETCODE_FALLBACK,
  LEETCODE_STREAK,
  type ContributionDay,
  type GitHubRepoSummary,
} from '../data/portfolioData';

export interface LiveProfilesState {
  // GitHub
  repoCount: number;
  repos: GitHubRepoSummary[];
  contributions: ContributionDay[];
  totalLastYear: number;
  githubToday: number;
  isLiveGithub: boolean;
  // LeetCode
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
  ranking: number;
  lcCalendar: ContributionDay[];
  lcStreak: number;
  lcActiveDays: number;
  leetcodeToday: number;
  todayDate: string;
  isLiveLeetCode: boolean;
  // Sync controls
  isRefreshing: boolean;
  lastSyncedAt: string | null;
  refresh: () => void;
}

function getTodayIsoStrings() {
  const now = new Date();
  const utc = now.toISOString().slice(0, 10);
  const local = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
  return { local, utc };
}

const { local: INITIAL_TODAY_ISO } = getTodayIsoStrings();

const CONTRIBUTION_EVENT_TYPES = new Set([
  'PushEvent',
  'CreateEvent',
  'PullRequestEvent',
  'IssuesEvent',
  'PullRequestReviewEvent',
]);

let storeState: Omit<LiveProfilesState, 'refresh'> = {
  repoCount: 27,
  repos: GITHUB_FALLBACK_REPOS,
  contributions: GITHUB_CONTRIBUTION_FALLBACK,
  totalLastYear: GITHUB_TOTAL_LAST_YEAR,
  githubToday: GITHUB_CONTRIBUTION_FALLBACK[GITHUB_CONTRIBUTION_FALLBACK.length - 1]?.count ?? 0,
  isLiveGithub: false,
  totalSolved: LEETCODE_FALLBACK.totalSolved,
  easy: LEETCODE_FALLBACK.easy,
  medium: LEETCODE_FALLBACK.medium,
  hard: LEETCODE_FALLBACK.hard,
  ranking: LEETCODE_FALLBACK.ranking,
  lcCalendar: LEETCODE_CONTRIBUTION_FALLBACK,
  lcStreak: LEETCODE_STREAK,
  lcActiveDays: LEETCODE_ACTIVE_DAYS,
  leetcodeToday: LEETCODE_CONTRIBUTION_FALLBACK[LEETCODE_CONTRIBUTION_FALLBACK.length - 1]?.count ?? 0,
  todayDate: INITIAL_TODAY_ISO,
  isLiveLeetCode: false,
  isRefreshing: false,
  lastSyncedAt: null,
};

const listeners = new Set<() => void>();
let inflightPromise: Promise<void> | null = null;
let lastFetchTimestamp = 0;

function notify() {
  listeners.forEach((cb) => cb());
}

function toLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  return count === 0 ? 0 : count <= 2 ? 1 : count <= 4 ? 2 : count <= 7 ? 3 : 4;
}

async function fetchLiveProfiles(force = false): Promise<void> {
  const now = Date.now();
  if (inflightPromise) return inflightPromise;
  if (!force && lastFetchTimestamp > 0 && now - lastFetchTimestamp < 15_000) {
    return;
  }

  storeState = { ...storeState, isRefreshing: true };
  notify();

  inflightPromise = (async () => {
    const next = { ...storeState, isRefreshing: false };
    const ts = Date.now();
    const { local, utc } = getTodayIsoStrings();

    const [userRes, reposRes, contribRes, eventsRes, lcRes] = await Promise.allSettled([
      fetch(`https://api.github.com/users/ggthedeveloper`, { cache: 'no-store' }),
      fetch(`https://api.github.com/users/ggthedeveloper/repos?sort=updated&per_page=6`, {
        cache: 'no-store',
      }),
      fetch(`https://github-contributions-api.jogruber.de/v4/ggthedeveloper?y=last&_t=${ts}`, {
        cache: 'no-store',
      }),
      fetch(`https://api.github.com/users/ggthedeveloper/events/public?per_page=100`, {
        cache: 'no-store',
      }),
      fetch(`https://leetcode-api-faisalshohag.vercel.app/ggthedeveloper?_t=${ts}`, {
        cache: 'no-store',
      }),
    ]);

    if (userRes.status === 'fulfilled' && userRes.value.ok) {
      const userData = await userRes.value.json();
      if (typeof userData.public_repos === 'number') {
        next.repoCount = userData.public_repos;
      }
    }

    if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
      const repoData = await reposRes.value.json();
      if (Array.isArray(repoData) && repoData.length > 0) {
        next.repos = repoData;
        next.isLiveGithub = true;
      }
    }

    if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
      const contribData = await contribRes.value.json();
      if (Array.isArray(contribData.contributions) && contribData.contributions.length > 0) {
        const recent = contribData.contributions.slice(-182).map((d: ContributionDay) => ({ ...d }));
        const todayEntry =
          recent.find((d: ContributionDay) => d.date === local) ??
          recent.find((d: ContributionDay) => d.date === utc) ??
          recent[recent.length - 1];
        next.contributions = recent;
        next.githubToday = todayEntry?.count ?? 0;
        next.todayDate = todayEntry?.date ?? local;
        if (typeof contribData.total?.lastYear === 'number') {
          next.totalLastYear = contribData.total.lastYear;
        }
        next.isLiveGithub = true;
      }
    }

    // Cross-check GitHub public events API so new pushes today appear before CDN cache expires
    if (eventsRes.status === 'fulfilled' && eventsRes.value.ok) {
      const events = await eventsRes.value.json();
      if (Array.isArray(events)) {
        let eventsTodayCount = 0;
        for (const ev of events) {
          if (!ev?.created_at || !CONTRIBUTION_EVENT_TYPES.has(ev.type)) continue;
          const evUtc = String(ev.created_at).slice(0, 10);
          const evLocalDate = new Date(ev.created_at);
          const evLocal = `${evLocalDate.getFullYear()}-${String(
            evLocalDate.getMonth() + 1
          ).padStart(2, '0')}-${String(evLocalDate.getDate()).padStart(2, '0')}`;
          if (evUtc === utc || evLocal === local) {
            eventsTodayCount += 1;
          }
        }
        if (eventsTodayCount > next.githubToday) {
          const delta = eventsTodayCount - next.githubToday;
          next.githubToday = eventsTodayCount;
          next.totalLastYear += delta;
          next.contributions = next.contributions.map((day, idx, arr) => {
            if (day.date === local || day.date === utc || idx === arr.length - 1) {
              return {
                ...day,
                count: Math.max(day.count, eventsTodayCount),
                level: toLevel(Math.max(day.count, eventsTodayCount)),
              };
            }
            return day;
          });
        }
        next.isLiveGithub = true;
      }
    }

    if (lcRes.status === 'fulfilled' && lcRes.value.ok) {
      const lcData = await lcRes.value.json();
      if (typeof lcData.totalSolved === 'number') {
        next.totalSolved = lcData.totalSolved;
        next.easy = lcData.easySolved ?? next.easy;
        next.medium = lcData.mediumSolved ?? next.medium;
        next.hard = lcData.hardSolved ?? next.hard;
        next.ranking = lcData.ranking ?? next.ranking;
        next.isLiveLeetCode = true;
      }
      if (lcData.submissionCalendar && typeof lcData.submissionCalendar === 'object') {
        const byDate: Record<string, number> = {};
        for (const [tsKey, count] of Object.entries(lcData.submissionCalendar)) {
          const iso = new Date(Number(tsKey) * 1000).toISOString().slice(0, 10);
          byDate[iso] = Number(count);
        }
        const today = new Date();
        const days: ContributionDay[] = [];
        let activeCount = 0;
        for (let i = 181; i >= 0; i--) {
          const d = new Date(today);
          d.setUTCDate(today.getUTCDate() - i);
          const iso = d.toISOString().slice(0, 10);
          const c = byDate[iso] ?? 0;
          if (c > 0) activeCount++;
          days.push({ date: iso, count: c, level: toLevel(c) });
        }
        next.lcCalendar = days;
        next.leetcodeToday = byDate[local] ?? byDate[utc] ?? days[days.length - 1]?.count ?? 0;
        if (activeCount > 0) {
          next.lcActiveDays = Math.max(next.lcActiveDays, activeCount);
        }
      }
    }

    lastFetchTimestamp = Date.now();
    next.lastSyncedAt = new Date().toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    storeState = next;
    inflightPromise = null;
    notify();
  })().catch(() => {
    storeState = { ...storeState, isRefreshing: false };
    inflightPromise = null;
    notify();
  });

  return inflightPromise;
}

let globalsRegistered = false;
function ensureGlobalSyncListeners() {
  if (globalsRegistered || typeof window === 'undefined') return;
  globalsRegistered = true;

  const handleVisibleOrFocus = () => {
    if (document.visibilityState === 'visible') {
      void fetchLiveProfiles(false);
    }
  };

  window.addEventListener('focus', handleVisibleOrFocus);
  document.addEventListener('visibilitychange', handleVisibleOrFocus);
  window.setInterval(() => {
    if (document.visibilityState === 'visible') {
      void fetchLiveProfiles(true);
    }
  }, 60_000);
}

const triggerRefresh = () => {
  void fetchLiveProfiles(true);
};

export function useLiveProfiles(): LiveProfilesState {
  const [, setVersion] = useState(0);

  useEffect(() => {
    ensureGlobalSyncListeners();
    const listener = () => setVersion((v) => v + 1);
    listeners.add(listener);
    void fetchLiveProfiles(false);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return {
    ...storeState,
    refresh: triggerRefresh,
  };
}
