import { useEffect, useState, useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Gauge,
  GithubLogo,
  GridFour,
  MagnifyingGlass,
  ShieldCheck,
} from '@phosphor-icons/react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

type CategoryFilter = 'All' | 'AI / ML' | 'Full-Stack' | '3D & Graphics';

function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3.5, 3.5]), {
    stiffness: 200,
    damping: 22,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRagVisual() {
  const [queryIdx, setQueryIdx] = useState(0);
  const reduce = useReducedMotion();
  const samples = [
    {
      q: 'CoFi structured pruning ratio?',
      ans: '75% pruning yields 3.8x compression and 1.89x speedup [Lecture_04.pdf, p.12].',
      score: 'RRF 0.94',
    },
    {
      q: 'Unindexed quantum gravity proof?',
      ans: 'Insufficient evidence in local workspace. Declining to answer.',
      score: 'Declined',
    },
  ];
  const current = samples[queryIdx];

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-4 font-mono text-xs"
      style={{
        background:
          'radial-gradient(circle at 20% 20%, rgba(52, 211, 153, 0.24), transparent 55%), radial-gradient(circle at 85% 80%, rgba(99, 102, 241, 0.26), transparent 55%), #070b14',
      }}
    >
      {/* Subtle dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.5) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-2">
        <span className="flex items-center gap-1.5 font-semibold text-white">
          <MagnifyingGlass size={14} className="text-emerald-400" />
          <span>FTS5 + Vector RRF</span>
        </span>
        <button
          type="button"
          onClick={() => setQueryIdx((prev) => (prev === 0 ? 1 : 0))}
          className="rounded-md border border-emerald-400/40 bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-200 transition-colors hover:bg-emerald-400/35"
        >
          Switch Query
        </button>
      </div>

      {/* Animated RAG pipeline nodes */}
      <div className="relative z-10 my-2 flex items-center justify-between gap-2">
        {['PDF / Audio', 'FTS5 + NumPy', 'RRF Fusion', 'Cited Note'].map((stage, i) => (
          <motion.div
            key={stage}
            animate={
              reduce
                ? undefined
                : {
                    borderColor: [
                      'rgba(56,189,248,0.2)',
                      'rgba(56,189,248,0.85)',
                      'rgba(56,189,248,0.2)',
                    ],
                    y: [0, -2, 0],
                  }
            }
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.45 }}
            className="flex-1 rounded-md border bg-black/55 px-1.5 py-1.5 text-center text-[9px] font-semibold text-emerald-100 backdrop-blur-sm"
          >
            {stage}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 rounded-lg border border-white/10 bg-black/60 p-2.5 backdrop-blur-sm">
        <p className="truncate text-[11px] font-semibold text-emerald-300">&gt; {current.q}</p>
        <p className="mt-1 line-clamp-2 text-[10.5px] leading-relaxed text-neutral-200">
          {current.ans}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-1.5 text-[10px] text-neutral-300">
        <span>EN / HI / Hinglish PDF</span>
        <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 font-semibold text-emerald-300">
          {current.score}
        </span>
      </div>
    </div>
  );
}

function AnimatedSecurityVisual() {
  const [verified, setVerified] = useState(true);
  const reduce = useReducedMotion();
  const bars = [14, 28, 18, 36, 22, 40, 26, 38, 20, 32, 18, 28, 16, 24];

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-4 font-mono text-xs"
      style={{
        background:
          'radial-gradient(circle at 50% 48%, rgba(14, 165, 233, 0.28), transparent 60%), radial-gradient(circle at 15% 85%, rgba(52, 211, 153, 0.18), transparent 50%), #050912',
      }}
    >
      {/* Animated concentric sonar pulse */}
      {!reduce && (
        <motion.div
          animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.35, 0.1, 0.35] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/35"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-2">
        <span className="flex items-center gap-1.5 font-semibold text-white">
          <ShieldCheck size={14} className="text-emerald-400" />
          <span>Allowlist &amp; Voice Hub</span>
        </span>
        <button
          type="button"
          onClick={() => setVerified((v) => !v)}
          className="rounded-md border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-white transition-colors hover:bg-white/20"
        >
          {verified ? 'Simulate Block' : 'Verify Hash'}
        </button>
      </div>

      <div className="relative z-10 flex h-14 items-center justify-center gap-1.5">
        {bars.map((height, idx) => (
          <motion.span
            key={idx}
            animate={reduce ? undefined : { height: [height * 0.35, height, height * 0.45] }}
            transition={{
              duration: 0.95,
              repeat: Infinity,
              repeatType: 'reverse',
              delay: idx * 0.07,
            }}
            className="w-1.5 rounded-full bg-gradient-to-t from-emerald-500 to-cyan-200 shadow-[0_0_10px_rgba(56,189,248,0.5)]"
            style={{ height }}
          />
        ))}
      </div>

      <div className="relative z-10 space-y-1 rounded-lg border border-white/10 bg-black/55 px-3 py-2 text-[11px] backdrop-blur-sm">
        <div className="flex items-center justify-between text-neutral-100">
          <span>tool: atomic_store_write</span>
          <span className={verified ? 'font-semibold text-emerald-300' : 'font-semibold text-amber-300'}>
            {verified ? 'SHA256 OK' : 'BLOCKED'}
          </span>
        </div>
        <div className="flex items-center justify-between text-neutral-300">
          <span>vitest: 393 passing</span>
          <span>Ollama Local</span>
        </div>
      </div>
    </div>
  );
}

function AnimatedFloodGridVisual() {
  const [activeCell, setActiveCell] = useState(24);
  const reduce = useReducedMotion();
  const cells = Array.from({ length: 48 }, (_, i) => ((i * 19 + 7) % 100) / 100);
  const selectedRisk = Math.round(cells[activeCell] * 100);

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-4 font-mono text-xs"
      style={{
        background:
          'radial-gradient(circle at 75% 30%, rgba(6, 182, 212, 0.28), transparent 55%), radial-gradient(circle at 20% 80%, rgba(37, 99, 235, 0.25), transparent 55%), #060b14',
      }}
    >
      {/* Animated radar sweep */}
      {!reduce && (
        <motion.div
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-2">
        <span className="flex items-center gap-1.5 font-semibold text-white">
          <GridFour size={14} className="text-cyan-300" />
          <span>810 Spatial Cells (500 m)</span>
        </span>
        <span className="rounded bg-cyan-400/20 px-2 py-0.5 text-[10.5px] font-semibold text-cyan-200 tabular-nums">
          Cell #{activeCell + 1}: {selectedRisk}% risk
        </span>
      </div>

      <div className="relative z-10 my-auto grid grid-cols-12 gap-1.5 py-2">
        {cells.map((risk, idx) => (
          <motion.button
            key={idx}
            type="button"
            onClick={() => setActiveCell(idx)}
            aria-label={`Inspect grid cell ${idx + 1}`}
            animate={
              !reduce && risk > 0.72
                ? { opacity: [0.65, 1, 0.65], scale: [1, 1.08, 1] }
                : undefined
            }
            transition={{ duration: 2, repeat: Infinity, delay: (idx % 6) * 0.2 }}
            className={`h-4 rounded-[3px] transition-transform hover:scale-125 ${
              activeCell === idx ? 'ring-2 ring-white' : ''
            }`}
            style={{
              backgroundColor:
                risk > 0.78
                  ? 'rgba(251, 191, 36, 0.9)'
                  : risk > 0.55
                  ? 'rgba(34, 211, 238, 0.85)'
                  : risk > 0.35
                  ? 'rgba(52, 211, 153, 0.42)'
                  : 'rgba(255, 255, 255, 0.12)',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-neutral-300">
        <span>XGBoost + TreeSHAP</span>
        <span className="font-semibold text-cyan-300">18 Tests Passing</span>
      </div>
    </div>
  );
}

function AnimatedRacingVisual() {
  const reduce = useReducedMotion();

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-4 font-mono text-xs"
      style={{
        background:
          'linear-gradient(180deg, #090d1f 0%, #0f172a 48%, #020617 100%)',
      }}
    >
      {/* Horizon glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[44%] h-24 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/30 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-2">
        <span className="flex items-center gap-1.5 font-semibold text-white">
          <Gauge size={14} className="text-emerald-400" />
          <span>WebGL Chase Telemetry</span>
        </span>
        <span className="rounded bg-emerald-400/20 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-300 tabular-nums">
          248 KM/H · 60 FPS
        </span>
      </div>

      {/* Perspective Track & Speed Streaks */}
      <div className="relative z-10 my-auto flex h-24 flex-col items-center justify-center overflow-hidden rounded-lg border border-emerald-400/25 bg-black/50">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-full opacity-40"
          style={{
            background:
              'repeating-linear-gradient(90deg, transparent, transparent 22px, rgba(56,189,248,0.2) 22px, rgba(56,189,248,0.2) 23px)',
          }}
          aria-hidden="true"
        />
        <div className="flex w-full items-center justify-around px-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              animate={reduce ? undefined : { x: [-36, 36], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 0.65, repeat: Infinity, ease: 'linear', delay: i * 0.08 }}
              className="h-1.5 w-10 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-200 shadow-[0_0_12px_rgba(56,189,248,0.7)]"
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-neutral-300">
        <span>Three.js Vehicle Physics</span>
        <span className="font-semibold text-emerald-300">Vercel Live</span>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const descRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const checkTruncation = () => {
      const el = descRef.current;
      if (!el || expanded) return;
      setIsTruncated(el.scrollHeight > el.clientHeight + 1);
    };

    checkTruncation();
    window.addEventListener('resize', checkTruncation);
    return () => window.removeEventListener('resize', checkTruncation);
  }, [expanded, project.summary]);

  return (
    <TiltCard className="h-full">
      <SpotlightCard className="flex h-full flex-col justify-between rounded-xl border border-neutral-200 bg-white transition-colors hover:border-emerald-600/40 dark:border-white/[0.08] dark:bg-neutral-900/50 dark:hover:border-emerald-400/40">
        <article className="relative z-10 flex h-full flex-col justify-between">
        <div>
          {/* Real Original Screenshot OR Basic Animated Visual */}
          <div className="relative aspect-video w-full overflow-hidden border-b border-neutral-200 bg-neutral-950 dark:border-white/[0.07]">
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <>
                {project.animatedKind === 'rag' && <AnimatedRagVisual />}
                {project.animatedKind === 'security' && <AnimatedSecurityVisual />}
                {project.animatedKind === 'flood-grid' && <AnimatedFloodGridVisual />}
                {project.animatedKind === 'racing' && <AnimatedRacingVisual />}
              </>
            )}
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                {project.badge}
              </span>
              <span className="font-mono text-[11px] text-neutral-600 dark:text-neutral-500">{project.category}</span>
            </div>

            <h3 className="mt-1.5 text-lg font-bold tracking-tight text-neutral-950 dark:text-neutral-100">
              {project.title}
            </h3>
            <p
              ref={descRef}
              className={`mt-1.5 text-sm leading-snug text-neutral-700 dark:text-neutral-400 ${
                expanded ? '' : 'line-clamp-2'
              }`}
            >
              {project.summary}
            </p>
            {(isTruncated || expanded) && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="mt-1.5 font-mono text-[11px] font-medium text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                {expanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>
        </div>

        {/* Footer: Compact Stack & Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 px-4 py-3 dark:border-white/[0.06]">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded bg-neutral-100 px-2 py-0.5 font-mono text-[11px] text-neutral-600 dark:bg-white/[0.05] dark:text-neutral-400"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3.5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                <span>Live</span>
                <ArrowUpRight size={14} weight="bold" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-neutral-700 transition-colors hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-neutral-100"
            >
              <GithubLogo size={14} />
              <span>Code</span>
            </a>
          </div>
        </div>
        </article>
      </SpotlightCard>
    </TiltCard>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const reduce = useReducedMotion();

  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="border-t border-neutral-200 py-20 dark:border-white/[0.08] sm:py-24">
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
              Selected Engineering
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-100 sm:text-4xl">
              Things I&apos;ve Built.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'AI / ML', 'Full-Stack', '3D & Graphics'] as CategoryFilter[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition-colors ${
                  filter === cat
                    ? 'bg-emerald-600 font-semibold text-white dark:bg-emerald-400 dark:text-neutral-950'
                    : 'border border-neutral-200 bg-white text-neutral-600 hover:text-neutral-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-neutral-400 dark:hover:text-neutral-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout={!reduce}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
