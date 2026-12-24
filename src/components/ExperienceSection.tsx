import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import {
  ArrowUpRight,
  Briefcase,
  Certificate,
  Code,
  Cpu,
  Database,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  UsersThree,
  X,
} from '@phosphor-icons/react';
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

function StackIcon({ title }: { title: string }) {
  if (title.includes('Languages')) return <Code size={15} className="shrink-0 text-amber-700 dark:text-[#ffd76a]" />;
  if (title.includes('AI')) return <Cpu size={15} className="shrink-0 text-amber-700 dark:text-[#ffd76a]" />;
  if (title.includes('Web')) return <Globe size={15} className="shrink-0 text-amber-700 dark:text-[#ffd76a]" />;
  return <Database size={15} className="shrink-0 text-amber-700 dark:text-[#ffd76a]" />;
}

export function ExperienceSection() {
  const reduce = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const [stackFilter, setStackFilter] = useState<string>('All');
  const [activeCert, setActiveCert] = useState<(typeof CERTIFICATIONS)[number] | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCert]);
  const visibleGroups =
    stackFilter === 'All' ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.title === stackFilter);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <section id="experience" className="border-t border-neutral-200 py-20 dark:border-white/[0.08] sm:py-24">
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400">
            Journey So Far
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-100 sm:text-4xl">
            Where I&apos;ve worked &amp; what I ship with.
          </h2>
        </div>

        {/* Quick-Facts About Me Strip */}
        <div className="glass-panel mt-8 grid grid-cols-2 gap-3 rounded-3xl p-4 sm:grid-cols-4">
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
            <p className="mt-1 text-sm font-semibold text-amber-700 dark:text-amber-400">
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
          {/* Scroll-driven glowing amber progress beam */}
          {!reduce && (
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute bottom-2 left-3.5 top-2 w-[2px] origin-top bg-gradient-to-b from-amber-500 via-amber-400 to-yellow-300 sm:left-5"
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
                <div className="absolute -left-8 top-5 flex h-7 w-7 items-center justify-center rounded-full border border-amber-600/40 bg-white text-amber-700 shadow-sm dark:border-amber-400/50 dark:bg-neutral-950 dark:text-amber-300 sm:-left-[3.25rem] sm:h-9 sm:w-9">
                  <KindIcon kind={item.kind} />
                </div>

                <SpotlightCard className="glass-panel rounded-3xl p-6">
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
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
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600 dark:bg-amber-400" />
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
                            <p className="font-mono text-xs font-semibold text-amber-700 tabular-nums dark:text-amber-300">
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

        {/* Technical Stack (ndex(4) glowing gold pills + interactive filter) */}
        <div id="stack" className="mt-14 scroll-mt-24 pt-2">
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-amber-900/15 pb-5 dark:border-amber-400/20">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-700 dark:text-[#ffd76a]">
                  Technical Stack
                </p>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-[#241a05] dark:text-[#f6f5ff]">
                  Tools, Frameworks &amp; Core Languages
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['All', ...SKILL_GROUPS.map((g) => g.title)].map((tab) => {
                  const active = stackFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setStackFilter(tab)}
                      className={`relative rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                        active
                          ? 'font-semibold text-white dark:text-[#0d0a05]'
                          : 'border border-amber-900/15 bg-amber-500/[0.05] text-[#4d3f1e] hover:border-amber-600/40 dark:border-amber-400/20 dark:bg-amber-400/[0.05] dark:text-[#e8dcc0] dark:hover:border-[#ffe08a]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="stackFilterPill"
                          transition={
                            reduce
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 380, damping: 30 }
                          }
                          className="absolute inset-0 rounded-full bg-amber-600 dark:bg-[#ffc83d]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-y-5 md:grid-cols-[240px_1fr] md:gap-x-8 md:gap-y-6">
              {visibleGroups.map((group) => (
                <div key={group.title} className="contents">
                  <dt className="flex items-center gap-2 self-start pt-1 font-semibold text-[#241a05] dark:text-[#f6f5ff]">
                    <StackIcon title={group.title} />
                    <span>{group.title}</span>
                    <span className="ml-auto rounded-full bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-800 dark:bg-amber-400/10 dark:text-[#ffd76a] md:ml-1">
                      {group.items.length}
                    </span>
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <motion.span
                        key={skill}
                        layout={!reduce}
                        initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.22 }}
                        className="rounded-full border border-amber-700/35 bg-amber-500/[0.06] px-3.5 py-1 font-mono text-xs text-[#241a05] shadow-[0_0_10px_rgba(255,200,61,0.16)] transition-all hover:-translate-y-0.5 hover:border-amber-600 hover:shadow-[0_0_16px_rgba(255,200,61,0.4)] dark:border-[#ffc83d]/45 dark:bg-[#ffc83d]/[0.07] dark:text-[#f6f5ff] dark:shadow-[0_0_10px_rgba(255,200,61,0.22)] dark:hover:border-[#ffe08a] dark:hover:shadow-[0_0_18px_rgba(255,224,138,0.48)]"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Certifications Grid with Attached Previews & Lightbox */}
        <div id="certifications" className="mt-14 scroll-mt-24 pt-2">
          <div className="mb-4 flex items-center gap-2 text-amber-700 dark:text-amber-400">
            <Certificate size={18} />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em]">Certifications</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="glass-panel group flex flex-col justify-between overflow-hidden rounded-3xl p-4"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    aria-label={`Preview ${cert.name} certificate`}
                    className="relative block aspect-[16/11] w-full overflow-hidden rounded-2xl border border-amber-900/15 bg-white dark:border-amber-400/20"
                  >
                    <img
                      src={cert.previewImage}
                      alt={`${cert.name} certificate preview`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-[#0d0a05]/80 px-2.5 py-1 font-mono text-[10px] font-medium text-[#ffe08a] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <Eye size={12} />
                      <span>Preview</span>
                    </span>
                  </button>

                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:bg-amber-400/10 dark:text-[#ffd76a]">
                      {cert.tag}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-600 dark:text-neutral-400">
                      {cert.issued}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-sm font-bold leading-snug text-neutral-950 dark:text-neutral-100">
                    {cert.name}
                  </h3>
                  <p className="mt-1 truncate font-mono text-[11px] text-neutral-600 dark:text-neutral-400">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-amber-900/15 pt-3 font-mono text-[11px] dark:border-amber-400/20">
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-neutral-700 transition-colors hover:text-[#9a6b00] dark:text-neutral-300 dark:hover:text-[#ffd76a]"
                  >
                    <FileText size={13} />
                    <span>View File</span>
                  </a>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-[#9a6b00] transition-colors hover:text-[#6b4700] dark:text-[#ffd76a] dark:hover:text-[#ffe08a]"
                  >
                    <span>Verify</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certificate Preview Lightbox */}
        {activeCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.name}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-4 sm:p-6"
            >
              <div className="mb-3 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-amber-700 dark:text-[#ffd76a]">
                    {activeCert.issuer} · {activeCert.issued} · ID {activeCert.credentialId}
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold text-[#241a05] dark:text-[#f6f5ff]">
                    {activeCert.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber-900/20 bg-amber-500/10 text-[#241a05] hover:border-amber-600 dark:border-amber-400/25 dark:text-[#f6f5ff]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-amber-900/15 bg-white dark:border-amber-400/20">
                <img
                  src={activeCert.previewImage}
                  alt={activeCert.name}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
                <a
                  href={activeCert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-900/20 px-4 py-1.5 font-mono text-xs font-medium text-[#241a05] hover:border-amber-600 dark:border-amber-400/30 dark:text-[#f6f5ff] dark:hover:border-[#ffe08a]"
                >
                  <FileText size={14} />
                  <span>Open Original File</span>
                </a>
                <a
                  href={activeCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-4 py-1.5 font-mono text-xs font-semibold text-white hover:bg-amber-700 dark:bg-[#ffc83d] dark:text-[#0d0a05] dark:hover:bg-[#ffe08a]"
                >
                  <span>Verify Online</span>
                  <ArrowUpRight size={14} weight="bold" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
