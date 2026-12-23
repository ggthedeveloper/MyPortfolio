import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Briefcase, Certificate, GraduationCap, UsersThree } from '@phosphor-icons/react';
import { CERTIFICATIONS, EXPERIENCES, PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

interface TimelineEntry {
  id: string;
  kind: 'Leadership' | 'Research' | 'Education';
  title: string;
  organization: string;
  period: string;
  bullets: string[];
  metrics?: { label: string; value: string }[];
}

const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    id: 'education',
    kind: 'Education',
    title: PROFILE.education.degree,
    organization: PROFILE.education.institution,
    period: PROFILE.education.period,
    bullets: [
      `CGPA: ${PROFILE.education.cgpa} (${PROFILE.education.cgpaNote}).`,
      'Core coursework: Data Structures & Algorithms, Design & Analysis of Algorithms, DBMS, Operating Systems, Linear Algebra, Probability & Statistics.',
    ],
    metrics: [{ label: 'CGPA', value: PROFILE.education.cgpa }],
  },
  {
    id: 'iit-bbs',
    kind: 'Research',
    title: EXPERIENCES[0].role,
    organization: EXPERIENCES[0].organization,
    period: EXPERIENCES[0].period,
    bullets: EXPERIENCES[0].highlights,
    metrics: EXPERIENCES[0].metrics,
  },
  {
    id: 'srm-research',
    kind: 'Research',
    title: EXPERIENCES[1].role,
    organization: EXPERIENCES[1].organization,
    period: EXPERIENCES[1].period,
    bullets: EXPERIENCES[1].highlights,
  },
  {
    id: 'coding-club',
    kind: 'Leadership',
    title: EXPERIENCES[2].role,
    organization: EXPERIENCES[2].organization,
    period: EXPERIENCES[2].period,
    bullets: [
      'Finalist at SIH 2026 internal round, SRM University AP.',
      ...EXPERIENCES[2].highlights,
    ],
    metrics: EXPERIENCES[2].metrics,
  },
];

function KindIcon({ kind }: { kind: TimelineEntry['kind'] }) {
  if (kind === 'Education') return <GraduationCap size={16} weight="bold" />;
  if (kind === 'Leadership') return <UsersThree size={16} weight="bold" />;
  return <Briefcase size={16} weight="bold" />;
}

export function ExperienceSection() {
  const reduce = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <section id="experience" className="border-t border-neutral-200 py-20 dark:border-white/[0.08] sm:py-24">
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
            Journey So Far
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-100 sm:text-4xl">
            Where I&apos;ve worked &amp; what I ship with.
          </h2>
        </div>

        {/* Quick-Facts About Me Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-white/[0.08] dark:bg-neutral-900/40 sm:grid-cols-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:text-neutral-500">
              Location
            </p>
            <p className="mt-1 text-sm font-semibold text-neutral-950 dark:text-neutral-100">
              Amaravati, India
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:text-neutral-500">
              Studying
            </p>
            <p className="mt-1 text-sm font-semibold text-neutral-950 dark:text-neutral-100">
              B.Tech CSE · SRM-AP
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:text-neutral-500">
              Graduation
            </p>
            <p className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              May 2028
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:text-neutral-500">
              Currently Building
            </p>
            <p className="mt-1 text-sm font-semibold text-neutral-950 dark:text-neutral-100">
              Pruned ML &amp; Local AI
            </p>
          </div>
        </div>

        {/* Vertical Scroll-Driven Timeline (All items visible, no tabs) */}
        <div ref={timelineRef} className="relative mt-12 pl-8 sm:pl-12">
          {/* Static background track */}
          <div
            className="absolute bottom-2 left-3.5 top-2 w-[2px] bg-neutral-200 dark:bg-white/[0.08] sm:left-5"
            aria-hidden="true"
          />
          {/* Scroll-driven glowing emerald progress beam */}
          {!reduce && (
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute bottom-2 left-3.5 top-2 w-[2px] origin-top bg-gradient-to-b from-emerald-500 via-emerald-400 to-teal-300 sm:left-5"
              aria-hidden="true"
            />
          )}

          <div className="space-y-6">
            {TIMELINE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reduce ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative"
              >
                {/* Timeline Node */}
                <div className="absolute -left-8 top-5 flex h-7 w-7 items-center justify-center rounded-full border border-emerald-600/40 bg-white text-emerald-700 shadow-sm dark:border-emerald-400/50 dark:bg-neutral-950 dark:text-emerald-300 sm:-left-[3.25rem] sm:h-9 sm:w-9">
                  <KindIcon kind={item.kind} />
                </div>

                <SpotlightCard className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-white/[0.08] dark:bg-neutral-900/50">
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                        {item.kind}
                      </span>
                      <span className="font-mono text-xs text-neutral-600 dark:text-neutral-500">{item.period}</span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-neutral-950 dark:text-neutral-100 sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-neutral-800 dark:text-neutral-300">
                      {item.organization}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-400">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {item.metrics && (
                      <div className="mt-5 flex flex-wrap gap-4 border-t border-neutral-200 pt-4 dark:border-white/[0.07]">
                        {item.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:text-neutral-500">
                              {m.label}
                            </p>
                            <p className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-300">
                              {m.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technical Arsenal Grid */}
        <div id="stack" className="mt-14 scroll-mt-24 pt-2">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
            Technical Stack
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-white/[0.08] dark:bg-neutral-900/40"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {group.title}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-neutral-200 bg-neutral-100 px-2.5 py-1 font-mono text-[11px] text-neutral-700 dark:border-white/[0.07] dark:bg-black/60 dark:text-neutral-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Grid from Resume */}
        <div id="certifications" className="mt-14 scroll-mt-24 pt-2">
          <div className="mb-4 flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
            <Certificate size={18} />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em]">Certifications</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 dark:border-white/[0.08] dark:bg-neutral-900/40"
              >
                <div>
                  <span className="inline-block rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                    {cert.tag}
                  </span>
                  <h3 className="mt-3 text-sm font-bold leading-snug text-neutral-950 dark:text-neutral-100">
                    {cert.name}
                  </h3>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-neutral-200 pt-2.5 font-mono text-[11px] text-neutral-600 dark:text-neutral-500 dark:border-white/[0.07]">
                  <span className="truncate">{cert.issuer}</span>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    <span>Verify</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
