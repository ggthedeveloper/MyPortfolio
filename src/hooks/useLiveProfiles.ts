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

const INITIAL_STATE: LiveProfilesState = {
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
};

let cachedState: LiveProfilesState | null = null;
let inflightPromise: Promise<LiveProfilesState> | null = null;

async function loadLiveProfiles(): Promise<LiveProfilesState> {
  if (cachedState) return cachedState;
  if (inflightPromise) return inflightPromise;

  inflightPromise = (async () => {
    const next: LiveProfilesState = { ...INITIAL_STATE };

    const [userRes, reposRes, contribRes, lcRes] = await Promise.allSettled([
      fetch('https://api.github.com/users/ggthedeveloper'),
      fetch('https://api.github.com/users/ggthedeveloper/repos?sort=updated&per_page=6'),
      fetch('https://github-contributions-api.jogruber.de/v4/ggthedeveloper?y=last'),
      fetch('https://leetcode-api-faisalshohag.vercel.app/ggthedeveloper'),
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
        const recent = contribData.contributions.slice(-182) as ContributionDay[];
        const { local, utc } = getTodayIsoStrings();
        const todayEntry =
          recent.find((d) => d.date === local) ??
          recent.find((d) => d.date === utc) ??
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
        for (const [ts, count] of Object.entries(lcData.submissionCalendar)) {
          const iso = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
          byDate[iso] = Number(count);
        }
        const { local, utc } = getTodayIsoStrings();
        const today = new Date();
        const days: ContributionDay[] = [];
        let activeCount = 0;
        for (let i = 181; i >= 0; i--) {
          const d = new Date(today);
          d.setUTCDate(today.getUTCDate() - i);
          const iso = d.toISOString().slice(0, 10);
          const c = byDate[iso] ?? 0;
          if (c > 0) activeCount++;
          const level: 0 | 1 | 2 | 3 | 4 =
            c === 0 ? 0 : c <= 2 ? 1 : c <= 4 ? 2 : c <= 7 ? 3 : 4;
          days.push({ date: iso, count: c, level });
        }
        next.lcCalendar = days;
        next.leetcodeToday = byDate[local] ?? byDate[utc] ?? days[days.length - 1]?.count ?? 0;
        if (activeCount > 0) {
          next.lcActiveDays = Math.max(next.lcActiveDays, activeCount);
        }
      }
    }

    cachedState = next;
    return next;
  })();

  return inflightPromise;
}

export function useLiveProfiles(): LiveProfilesState {
  const [state, setState] = useState<LiveProfilesState>(() => cachedState ?? INITIAL_STATE);

  useEffect(() => {
    let active = true;
    loadLiveProfiles()
      .then((res) => {
        if (active) setState(res);
      })
      .catch(() => {
        // Keep verified fallback
      });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
