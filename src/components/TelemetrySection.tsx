import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowsClockwise, ArrowUpRight, Code, GitBranch, Medal } from '@phosphor-icons/react';
import { LEETCODE_FALLBACK, PROFILE, type ContributionDay } from '../data/portfolioData';
import { useLiveProfiles } from '../hooks/useLiveProfiles';
import { SpotlightCard } from './SpotlightCard';

function toWeeks(days: ContributionDay[]): ContributionDay[][] {
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

function formatDayLabel(iso: string): string {
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

interface ActivityHeatmapProps {
  title: string;
  summaryLabel: string;
  days: ContributionDay[];
  todayDate: string;
  unitSingular: string;
  unitPlural: string;
  githubToday: number;
  leetcodeToday: number;
  isLiveGithub: boolean;
  isLiveLeetCode: boolean;
}

function ActivityHeatmap({
  title,
  summaryLabel,
  days,
  todayDate,
  unitSingular,
  unitPlural,
  githubToday,
  leetcodeToday,
  isLiveGithub,
  isLiveLeetCode,
}: ActivityHeatmapProps) {
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null);
  const [showTodayPanel, setShowTodayPanel] = useState(false);
  const weeks = toWeeks(days);

  const handleBoxClick = () => {
    setShowTodayPanel((prev) => !prev);
    if (!selectedDay && days.length > 0) {
      setSelectedDay(days[days.length - 1]);
    }
  };

  return (
    <div
      onClick={handleBoxClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleBoxClick();
        }
      }}
      aria-expanded={showTodayPanel}
      className="mt-6 cursor-pointer rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 transition-colors hover:border-emerald-500/40 dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-emerald-400/35"
    >
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-neutral-600 dark:text-neutral-400">
        <span>{title}</span>
        <span className="font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
          {summaryLabel}
        </span>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day) => {
              const isSelected = selectedDay?.date === day.date;
              return (
                <button
                  key={day.date}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedDay(day);
                    setShowTodayPanel(true);
                  }}
                  aria-label={`${day.date}: ${day.count} ${day.count === 1 ? unitSingular : unitPlural}`}
                  title={`${day.date}: ${day.count} ${day.count === 1 ? unitSingular : unitPlural}`}
                  className={`h-2.5 w-2.5 rounded-[2px] transition-transform hover:scale-125 focus:outline-none ${
                    isSelected ? 'scale-125 ring-1 ring-neutral-950 dark:ring-white' : ''
                  } ${
                    day.level === 0
                      ? 'bg-neutral-200 dark:bg-white/[0.06]'
                      : day.level === 1
                      ? 'bg-emerald-500/35 dark:bg-emerald-400/30'
                      : day.level === 2
                      ? 'bg-emerald-500/60 dark:bg-emerald-400/55'
                      : day.level === 3
                      ? 'bg-emerald-600/85 dark:bg-emerald-400/80'
                      : 'bg-emerald-600 dark:bg-emerald-300'
                  }`}
                />
              );
            })}
          </div>
        ))}
      </div>

      {showTodayPanel ? (
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-3 rounded-lg border border-emerald-600/25 bg-white p-3 font-mono text-xs dark:border-emerald-400/25 dark:bg-black/60"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 dark:border-white/[0.08]">
            <span className="font-semibold text-neutral-900 dark:text-neutral-100">
              {selectedDay ? formatDayLabel(selectedDay.date) : formatDayLabel(todayDate)}:{' '}
              <span className="text-emerald-700 dark:text-emerald-400">
                {selectedDay ? selectedDay.count : 0}{' '}
                {selectedDay && selectedDay.count === 1 ? unitSingular : unitPlural}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600 dark:bg-emerald-400" />
              Live Today ({formatDayLabel(todayDate)})
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-md bg-neutral-100 px-2.5 py-1.5 dark:bg-white/[0.04]">
              <span className="text-neutral-600 dark:text-neutral-400">GitHub Today</span>
              <span className="font-semibold text-neutral-950 tabular-nums dark:text-emerald-300">
                {githubToday} {githubToday === 1 ? 'contrib' : 'contribs'}
                {isLiveGithub ? ' · Live' : ''}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-md bg-neutral-100 px-2.5 py-1.5 dark:bg-white/[0.04]">
              <span className="text-neutral-600 dark:text-neutral-400">LeetCode Today</span>
              <span className="font-semibold text-neutral-950 tabular-nums dark:text-emerald-300">
                {leetcodeToday} {leetcodeToday === 1 ? 'submission' : 'submissions'}
                {isLiveLeetCode ? ' · Live' : ''}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-2 font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
          Click any activity box to inspect live GitHub &amp; LeetCode counts for today
        </p>
      )}
    </div>
  );
}

export function TelemetrySection() {
  const live = useLiveProfiles();
  const reduce = useReducedMotion();

  const total = live.totalSolved || 1;
  const easyPct = (live.easy / total) * 100;
  const medPct = (live.medium / total) * 100;
  const hardPct = (live.hard / total) * 100;

  const topLanguages = Array.from(
    new Set(live.repos.map((r) => r.language).filter((l): l is string => Boolean(l)))
  ).slice(0, 4);

  return (
    <section id="telemetry" className="border-t border-neutral-200 dark:border-white/[0.08] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
              Live Profiles
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-100 sm:text-4xl">
              Coding Profiles &amp; Live Stats.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-700 dark:text-neutral-400">
              Synchronized problem-solving metrics from LeetCode and contribution activity from GitHub.
            </p>
          </div>

          <button
            type="button"
            onClick={live.refresh}
            disabled={live.isRefreshing}
            className="inline-flex w-fit items-center gap-2 self-start rounded-full border border-neutral-300 bg-white px-4 py-2 font-mono text-xs font-medium text-neutral-800 transition-colors hover:border-emerald-600/50 hover:text-emerald-700 disabled:opacity-60 sm:self-auto dark:border-white/15 dark:bg-white/[0.04] dark:text-neutral-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
          >
            <ArrowsClockwise
              size={14}
              className={live.isRefreshing ? 'animate-spin text-emerald-500' : 'text-emerald-500'}
            />
            <span>{live.isRefreshing ? 'Syncing...' : 'Sync Live'}</span>
            {live.lastSyncedAt && (
              <span className="text-[10px] text-neutral-500 tabular-nums dark:text-neutral-400">
                {live.lastSyncedAt}
              </span>
            )}
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LeetCode Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <SpotlightCard className="glass-panel flex h-full flex-col justify-between rounded-xl p-6">
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-neutral-200 dark:border-white/[0.08] pb-4">
                    <div className="flex items-center gap-2.5">
                      <Code size={18} className="text-emerald-700 dark:text-emerald-400" />
                      <span className="font-mono text-sm font-semibold text-neutral-950 dark:text-neutral-100">
                        LeetCode · {LEETCODE_FALLBACK.username}
                      </span>
                    </div>
                    <a
                      href={PROFILE.links.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      <span>Profile</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>

                  <div className="mt-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
                    <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-4 border-neutral-200 dark:border-white/[0.08]">
                      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="44"
                          fill="none"
                          stroke="#34d399"
                          strokeWidth="6"
                          strokeDasharray={`${(easyPct + medPct) * 2.76} 276`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="text-center">
                        <p className="font-mono text-2xl font-bold text-neutral-950 dark:text-neutral-100 tabular-nums">
                          {live.totalSolved}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                          Solved
                        </p>
                      </div>
                    </div>

                    <div className="w-full space-y-2.5 font-mono text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-neutral-700 dark:text-neutral-400">Easy</span>
                        <span className="font-medium text-neutral-950 dark:text-neutral-100 tabular-nums">
                          {live.easy} ({Math.round(easyPct)}%)
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-neutral-700 dark:text-neutral-400">Medium</span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">
                          {live.medium} ({Math.round(medPct)}%)
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-neutral-700 dark:text-neutral-400">Hard</span>
                        <span className="font-medium text-neutral-950 dark:text-neutral-100 tabular-nums">
                          {live.hard} ({Math.round(hardPct)}%)
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-t border-neutral-200 pt-2 dark:border-white/[0.07]">
                        <span className="text-neutral-600 dark:text-neutral-500">Profile Rank</span>
                        <span className="font-semibold text-neutral-900 dark:text-neutral-200 tabular-nums">
                          #{live.ranking.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <ActivityHeatmap
                  title="26-Week LeetCode Activity"
                  summaryLabel={`${live.lcStreak}d streak · ${live.lcActiveDays}d active${live.isLiveLeetCode ? ' · Live' : ''}`}
                  days={live.lcCalendar}
                  todayDate={live.todayDate}
                  unitSingular="submission"
                  unitPlural="submissions"
                  githubToday={live.githubToday}
                  leetcodeToday={live.leetcodeToday}
                  isLiveGithub={live.isLiveGithub}
                  isLiveLeetCode={live.isLiveLeetCode}
                />

                <div className="mt-4 flex flex-wrap gap-2">
                  {LEETCODE_FALLBACK.badges.map((badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-600/25 dark:border-emerald-400/20 bg-emerald-500/[0.08] dark:bg-emerald-400/[0.06] px-2.5 py-1 font-mono text-[11px] text-emerald-800 dark:text-emerald-200"
                    >
                      <Medal size={13} className="text-emerald-700 dark:text-emerald-400" />
                      <span>{badge}</span>
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* GitHub Card (Clean Summary + Activity Heatmap, no repeated repo cards) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <SpotlightCard className="glass-panel flex h-full flex-col justify-between rounded-xl p-6">
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-neutral-200 dark:border-white/[0.08] pb-4">
                    <div className="flex items-center gap-2.5">
                      <GitBranch size={18} className="text-emerald-700 dark:text-emerald-400" />
                      <span className="font-mono text-sm font-semibold text-neutral-950 dark:text-neutral-100">
                        GitHub · {PROFILE.handle}
                      </span>
                    </div>
                    <a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      <span>Profile</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>

                  {/* Clean Key GitHub Metrics */}
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                        Contributions
                      </p>
                      <p className="mt-1.5 font-mono text-2xl font-bold text-emerald-700 tabular-nums dark:text-emerald-300">
                        {live.totalLastYear}
                      </p>
                    </div>
                    <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                        Public Repos
                      </p>
                      <p className="mt-1.5 font-mono text-2xl font-bold text-neutral-950 tabular-nums dark:text-neutral-100">
                        {live.repoCount}
                      </p>
                    </div>
                    <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                        Sync Status
                      </p>
                      <p className="mt-1.5 font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-200">
                        {live.isLiveGithub ? 'Live API' : 'Verified'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Real 26-Week GitHub Contribution Heatmap */}
                <ActivityHeatmap
                  title="26-Week GitHub Activity"
                  summaryLabel={`${live.totalLastYear} contributions (1y)${live.isLiveGithub ? ' · Live' : ''}`}
                  days={live.contributions}
                  todayDate={live.todayDate}
                  unitSingular="contribution"
                  unitPlural="contributions"
                  githubToday={live.githubToday}
                  leetcodeToday={live.leetcodeToday}
                  isLiveGithub={live.isLiveGithub}
                  isLiveLeetCode={live.isLiveLeetCode}
                />

                {/* Active Languages Strip */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {topLanguages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-lg border border-neutral-200 bg-neutral-100 px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-neutral-300"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
