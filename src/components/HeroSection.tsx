import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowDownRight,
  Code,
  FilePdf,
  Flask,
  GithubLogo,
  LinkedinLogo,
  MapPin,
} from '@phosphor-icons/react';
import { MagneticButton } from './MagneticButton';
import { InteractiveTerminal } from './InteractiveTerminal';
import { ParticleField } from './ParticleField';
import { PROFILE, RESUME_URL } from '../data/portfolioData';
import { useLiveProfiles } from '../hooks/useLiveProfiles';

const PRUNING_MODES = [
  { ratio: '50%', compression: '2.1x', speedup: '1.42x', acc: '92.18%' },
  { ratio: '75%', compression: '3.8x', speedup: '1.89x', acc: '91.06%' },
  { ratio: '90%', compression: '7.4x', speedup: '2.45x', acc: '86.40%' },
];

const ROTATING_ROLES = [
  'AI/ML Engineer & Full Stack (MERN) Developer',
  'Ex-ML/DL Research Intern @ IIT Bhubaneswar',
  'Transformer Compression · 3.8× CoFi Pruning',
  'Local-First RAG & Production Web Systems',
  'Associate Convenor · 500+ Member Coding Club',
];

type RoleLens = 'ML Research' | 'Full-Stack' | 'DSA & Systems';

const LENS_KEYS: RoleLens[] = ['ML Research', 'Full-Stack', 'DSA & Systems'];

export function HeroSection() {
  const reduce = useReducedMotion();
  const live = useLiveProfiles();
  const sectionRef = useRef<HTMLElement>(null);
  const [istTime, setIstTime] = useState('');
  const [pruningIdx, setPruningIdx] = useState(1);
  const [roleTickerIdx, setRoleTickerIdx] = useState(0);

  const marqueeItems = [
    '3.8x CoFi Pruning Compression',
    'IIT Bhubaneswar ML Intern',
    '9.49 CGPA · SRM University AP',
    `${live.totalSolved} LeetCode Solved`,
    `${live.totalLastYear} GitHub Contributions`,
    '500+ Coding Club Members',
    'SIH 2026 Internal Finalist',
    'PyTorch · FastAPI · React 19',
  ];
  const [roleLens, setRoleLens] = useState<RoleLens>('ML Research');
  const [lensPaused, setLensPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitParallax = useTransform(scrollYProgress, [0, 1], [0, -32]);

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const ticker = setInterval(() => {
      setRoleTickerIdx((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2800);
    return () => clearInterval(ticker);
  }, [reduce]);

  useEffect(() => {
    if (reduce || lensPaused) return;
    const lensTimer = setInterval(() => {
      setRoleLens((prev) => {
        const nextIdx = (LENS_KEYS.indexOf(prev) + 1) % LENS_KEYS.length;
        return LENS_KEYS[nextIdx];
      });
    }, 4500);
    return () => clearInterval(lensTimer);
  }, [reduce, lensPaused, roleLens]);

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(40);

  const spotlightBg = useMotionTemplate`radial-gradient(600px circle at ${spotX}% ${spotY}%, rgba(255, 200, 61, 0.14), transparent 70%)`;

  const handleSectionMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const activePruning = PRUNING_MODES[pruningIdx];
  const roleLenses: Record<RoleLens, { tagline: string; summary: string; highlight: string }> = {
    'ML Research': {
      tagline: 'I prune Transformers & ship applied ML.',
      summary:
        'Ex-ML/DL Research Intern at IIT Bhubaneswar. Implemented CoFi structured pruning on BERT-base, DistilBERT, and GPT-2 (3.8× compression, 1.89× speedup), plus rainfall & flood ML systems.',
      highlight: '3.8× CoFi Compression · >91% SST-2',
    },
    'Full-Stack': {
      tagline: 'I build MERN & local-first AI products.',
      summary:
        'End-to-end engineering with MongoDB, Express, React 19, Node.js, FastAPI, and TypeScript. Shipped TakeNotes (Hybrid RAG), TEJVION AI (393 tests), and VarshaPurvanumanAI (763 districts).',
      highlight: '560+ Automated Tests · 4 Live Apps',
    },
    'DSA & Systems': {
      tagline: 'I engineer fast, test-backed systems.',
      summary: `B.Tech CSE at SRM University AP (9.49 CGPA) and Associate Convenor of the 500+ member Coding Club. Strong in C++, Python, algorithms (${live.totalSolved} LeetCode solved · ${live.lcStreak}d max streak), and Dockerized services.`,
      highlight: `9.49 CGPA · ${live.totalSolved} LeetCode Solved`,
    },
  };
  const activeLens = roleLenses[roleLens];

  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={handleSectionMove}
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-between overflow-hidden pt-8 pb-6 sm:pt-10 lg:pt-12"
    >
      <ParticleField />
      {!reduce && (
        <>
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-amber-500/15 blur-[110px]"
            aria-hidden="true"
          />
          <motion.div
            animate={{ x: [0, -25, 0], y: [0, 25, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute right-0 top-24 h-96 w-96 rounded-full bg-yellow-600/15 blur-[120px]"
            aria-hidden="true"
          />
          <motion.div
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative mx-auto my-auto grid w-full max-w-[1760px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-end lg:gap-12 lg:px-12 xl:px-16">
        {/* Left Column (7 cols): Interactive Role Lens + Crisp Typography + Terminal */}
        <div className="lg:col-span-7">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-600/30 bg-amber-500/10 px-3 py-1 text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-600 dark:bg-amber-400" />
              Available for ML &amp; SWE Roles
            </span>
            {istTime && (
              <span className="text-neutral-600 tabular-nums dark:text-neutral-400">{istTime}</span>
            )}
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="gold-shine text-[2.35rem] leading-[1.06] font-bold tracking-tight sm:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] lg:leading-[1.02]"
          >
            Gaurav Gautam.
          </motion.h1>

          {/* Auto-cycling Role & Highlight Ticker below name */}
          <div className="mt-3 flex h-7 items-center overflow-hidden font-mono text-xs sm:text-sm">
            <span className="mr-2 text-amber-700 dark:text-[#ffc83d]">❯</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={roleTickerIdx}
                initial={reduce ? false : { opacity: 0, y: 12, filter: 'blur(5px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={reduce ? undefined : { opacity: 0, y: -12, filter: 'blur(5px)' }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="truncate font-medium text-[#4d3f1e] dark:text-[#ffe08a]"
              >
                {ROTATING_ROLES[roleTickerIdx]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Interactive & Auto-Cycling Role Lens Switcher */}
          <div
            onMouseEnter={() => setLensPaused(true)}
            onMouseLeave={() => setLensPaused(false)}
          >
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {LENS_KEYS.map((lens) => {
                const isActive = roleLens === lens;
                return (
                  <button
                    key={lens}
                    type="button"
                    onClick={() => setRoleLens(lens)}
                    className={`relative rounded-full px-3.5 py-1 font-mono text-xs transition-colors ${
                      isActive
                        ? 'font-semibold text-white dark:text-neutral-950'
                        : 'border border-neutral-300 bg-white text-neutral-600 hover:border-amber-500/50 hover:text-neutral-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-400 dark:hover:text-neutral-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="roleLensPill"
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 30 }
                        }
                        className="absolute inset-0 rounded-full bg-amber-600 shadow-sm dark:bg-amber-400"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{lens}</span>
                  </button>
                );
              })}
            </div>

            {/* Animated Lens Tagline & Bio */}
            <div className="mt-4 min-h-[126px] sm:min-h-[108px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={roleLens}
                  initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={reduce ? undefined : { opacity: 0, y: -12, filter: 'blur(6px)' }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-2xl font-semibold tracking-tight text-neutral-800 sm:text-[1.75rem] dark:text-neutral-100">
                    <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-600 bg-clip-text text-transparent dark:from-amber-300 dark:via-amber-400 dark:to-yellow-300">
                      {activeLens.tagline}
                    </span>
                  </p>
                  <motion.p
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-2.5 max-w-[66ch] text-sm leading-relaxed text-neutral-600 sm:text-base lg:text-[1.05rem] dark:text-neutral-400"
                  >
                    {activeLens.summary}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            <MagneticButton
              href="#projects"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 dark:bg-amber-400 dark:text-neutral-950 dark:shadow-[0_0_28px_rgba(255,200,61,0.28)] dark:hover:bg-amber-300"
            >
              <span>Things I&apos;ve Built</span>
              <ArrowDownRight size={16} weight="bold" />
            </MagneticButton>

            <MagneticButton
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-amber-600/35 bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-700 transition-colors hover:border-amber-600/60 hover:bg-amber-500/15 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-300 dark:hover:border-amber-400/70 dark:hover:bg-amber-400/20"
            >
              <FilePdf size={16} weight="regular" />
              <span>Resume</span>
            </MagneticButton>

            <MagneticButton
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 transition-all hover:border-[#b57d00] hover:bg-[#fff8e6] hover:text-[#6b4700] hover:shadow-[0_0_18px_rgba(255,200,61,0.35)] dark:border-neutral-200/15 dark:bg-white/[0.04] dark:text-neutral-100 dark:hover:border-[#ffe08a] dark:hover:bg-[#ffc83d]/15 dark:hover:text-[#ffe08a] dark:hover:shadow-[0_0_22px_rgba(255,224,138,0.45)]"
            >
              <GithubLogo size={16} weight="regular" />
              <span>GitHub</span>
            </MagneticButton>

            <MagneticButton
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 transition-all hover:border-[#b57d00] hover:bg-[#fff8e6] hover:text-[#6b4700] hover:shadow-[0_0_18px_rgba(255,200,61,0.35)] dark:border-neutral-200/15 dark:bg-white/[0.04] dark:text-neutral-100 dark:hover:border-[#ffe08a] dark:hover:bg-[#ffc83d]/15 dark:hover:text-[#ffe08a] dark:hover:shadow-[0_0_22px_rgba(255,224,138,0.45)]"
            >
              <LinkedinLogo size={16} weight="regular" />
              <span>LinkedIn</span>
            </MagneticButton>
          </motion.div>

          {/* Interactive CLI Terminal */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-6"
          >
            <InteractiveTerminal />
          </motion.div>
        </div>

        {/* Right Column (5 cols): Frameless Emerging Portrait + Floating Glass Stat Cards */}
        <motion.div
          style={reduce ? undefined : { y: portraitParallax }}
          initial={reduce ? false : { opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center sm:max-w-[420px] lg:max-w-[460px]">
            {/* Warm golden rim-light aura behind portrait */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#d4891a]/30 via-[#ffc83d]/20 to-[#ffe08a]/15 blur-3xl"
              aria-hidden="true"
            />

            {/* Sleek Golden-Edged Glassmorphic Portrait Card */}
            <div className="relative w-full rounded-3xl bg-gradient-to-br from-[#ffe08a]/55 via-[#ffc83d]/30 to-[#8a5a00]/45 p-[2px] shadow-[0_20px_50px_rgba(0,0,0,0.45),0_0_28px_rgba(255,200,61,0.22)]">
              <div className="glass-panel rounded-[22px] p-3 sm:p-4">
                <div className="relative overflow-hidden rounded-2xl bg-[#0d0a05]">
                  <img
                    src={PROFILE.avatar}
                    alt="Gaurav Gautam portrait"
                    className="relative h-[300px] w-full object-cover object-top contrast-[1.04] saturate-[1.04] transition-transform duration-700 hover:scale-[1.03] sm:h-[360px] lg:h-[400px]"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0d0a05]/65 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Identity Row cleanly below portrait */}
                <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-snug text-[#241a05] dark:text-[#f6f5ff]">
                      AI/ML Engineer &amp; Full Stack (MERN) Developer
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-[#4d3f1e] dark:text-[#e8dcc0]">
                      <MapPin size={12} className="shrink-0 text-amber-700 dark:text-[#ffd76a]" />
                      <span className="truncate">B.Tech CSE · SRM-AP · Ex-IIT BBS</span>
                    </p>
                  </div>
                  <span className="shrink-0 rounded-xl border border-amber-700/25 bg-amber-500/10 px-2.5 py-1 font-mono text-sm font-bold text-[#765000] tabular-nums dark:border-[#ffc83d]/35 dark:bg-[#ffc83d]/10 dark:text-[#ffd76a]">
                    9.49
                  </span>
                </div>

                {/* Interactive 2-Tile Bar */}
                <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-amber-900/15 pt-3 dark:border-amber-400/20">
                  <button
                    type="button"
                    onClick={() => setPruningIdx((prev) => (prev + 1) % PRUNING_MODES.length)}
                    className="group flex items-center justify-between rounded-2xl border border-amber-900/15 bg-amber-500/[0.06] p-3 text-left transition-all hover:-translate-y-0.5 hover:border-amber-600/50 active:scale-[0.98] dark:border-amber-400/25 dark:bg-amber-400/[0.06] dark:hover:border-[#ffe08a]"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#4d3f1e] dark:text-[#e8dcc0]">
                        <Flask size={12} className="text-amber-700 dark:text-[#ffd76a]" />
                        <span>CoFi {activePruning.ratio}</span>
                      </div>
                      <p className="mt-1 font-mono text-lg font-bold text-[#765000] tabular-nums dark:text-[#ffd76a]">
                        {activePruning.compression}
                      </p>
                      <p className="font-mono text-[10px] text-amber-700 dark:text-amber-300">
                        Tap ratio →
                      </p>
                    </div>
                  </button>

                  <a
                    href="#telemetry"
                    className="group flex items-center justify-between rounded-2xl border border-amber-900/15 bg-amber-500/[0.06] p-3 text-left transition-all hover:-translate-y-0.5 hover:border-amber-600/50 dark:border-amber-400/25 dark:bg-amber-400/[0.06] dark:hover:border-[#ffe08a]"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#4d3f1e] dark:text-[#e8dcc0]">
                        <Code size={12} className="text-amber-700 dark:text-[#ffd76a]" />
                        <span>LeetCode · {live.lcStreak}d</span>
                      </div>
                      <p className="mt-1 font-mono text-lg font-bold text-[#765000] tabular-nums dark:text-[#ffd76a]">
                        {live.totalSolved}
                      </p>
                      <p className="font-mono text-[10px] text-amber-700 dark:text-amber-300">
                        View live →
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Single Kinetic Marquee Strip */}
      <div className="relative mt-8 w-full overflow-hidden border-y border-amber-900/15 bg-[#fffcf2]/70 py-3 backdrop-blur-md dark:border-amber-400/20 dark:bg-[#261c08]/50">
        <motion.div
          animate={reduce ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.16em] text-neutral-700 dark:text-neutral-400"
        >
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10">
              <span
                className={
                  idx % 2 === 0
                    ? 'font-semibold text-amber-700 dark:font-normal dark:text-amber-400'
                    : 'text-neutral-800 dark:text-neutral-300'
                }
              >
                {item}
              </span>
              <span
                className="h-1 w-1 rounded-full bg-neutral-400 dark:bg-neutral-700"
                aria-hidden="true"
              />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
