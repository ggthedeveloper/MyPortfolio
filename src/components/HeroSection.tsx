import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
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
import { PROFILE } from '../data/portfolioData';
import { useLiveProfiles } from '../hooks/useLiveProfiles';

const PRUNING_MODES = [
  { ratio: '50%', compression: '2.1x', speedup: '1.42x', acc: '92.18%' },
  { ratio: '75%', compression: '3.8x', speedup: '1.89x', acc: '91.06%' },
  { ratio: '90%', compression: '7.4x', speedup: '2.45x', acc: '86.40%' },
];

type RoleLens = 'ML Research' | 'Full-Stack' | 'DSA & Systems';

const ROLE_LENSES: Record<
  RoleLens,
  { tagline: string; summary: string; highlight: string }
> = {
  'ML Research': {
    tagline: 'I prune Transformers & build lean AI.',
    summary:
      'Former ML/DL Research Intern at IIT Bhubaneswar. Implemented CoFi structured pruning on BERT, DistilBERT, and GPT-2, hitting 3.8x compression with 1.89x faster inference.',
    highlight: '3.8x CoFi Compression · >91% SST-2',
  },
  'Full-Stack': {
    tagline: 'I ship resilient, local-first software.',
    summary:
      'Building end-to-end systems with React 19, TypeScript, FastAPI, and Docker. Shipped TakeNotes (Hybrid RAG), TEJVION AI (393 tests), and VarshaPurvanumanAI (763 districts).',
    highlight: '560+ Automated Tests · 4 Live Apps',
  },
  'DSA & Systems': {
    tagline: 'I build systems that scale under pressure.',
    summary:
      'B.Tech CSE at SRM University AP (9.49 CGPA) and Associate Convenor of the 500+ member Coding Club. Solved 265 LeetCode problems with a 26-day active streak.',
    highlight: '9.49 CGPA · 265 LeetCode Solved',
  },
};

export function HeroSection() {
  const reduce = useReducedMotion();
  const live = useLiveProfiles();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [istTime, setIstTime] = useState('');
  const [pruningIdx, setPruningIdx] = useState(1);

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

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(40);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), {
    stiffness: 190,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 190,
    damping: 20,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(600px circle at ${spotX}% ${spotY}%, rgba(52, 211, 153, 0.14), transparent 70%)`;
  const sheenBg = useMotionTemplate`radial-gradient(320px circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.16), transparent 65%)`;

  const handleSectionMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerX.set(nx - 0.5);
    pointerY.set(ny - 0.5);
    sheenX.set(nx * 100);
    sheenY.set(ny * 100);
  };

  const handleCardLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const activePruning = PRUNING_MODES[pruningIdx];
  const activeLens = ROLE_LENSES[roleLens];

  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={handleSectionMove}
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-between overflow-hidden pt-8 pb-6 sm:pt-10 lg:pt-12"
    >
      <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <ParticleField />
      {!reduce && (
        <>
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-emerald-500/15 blur-[110px]"
            aria-hidden="true"
          />
          <motion.div
            animate={{ x: [0, -25, 0], y: [0, 25, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute right-0 top-24 h-96 w-96 rounded-full bg-teal-600/15 blur-[120px]"
            aria-hidden="true"
          />
          <motion.div
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative mx-auto my-auto grid w-full max-w-[1760px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 xl:px-16">
        {/* Left Column (7 cols): Interactive Role Lens + Crisp Typography + Terminal */}
        <div className="lg:col-span-7">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-500/10 px-3 py-1 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600 dark:bg-emerald-400" />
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
            className="text-4xl font-bold tracking-tight text-neutral-950 sm:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] lg:leading-[1.02] dark:text-white"
          >
            Gaurav Gautam.
          </motion.h1>

          {/* Interactive Role Lens Switcher */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {(Object.keys(ROLE_LENSES) as RoleLens[]).map((lens) => (
              <button
                key={lens}
                type="button"
                onClick={() => setRoleLens(lens)}
                className={`rounded-full px-3.5 py-1 font-mono text-xs transition-all ${
                  roleLens === lens
                    ? 'bg-emerald-600 font-semibold text-white shadow-sm dark:bg-emerald-400 dark:text-neutral-950'
                    : 'border border-neutral-300 bg-white text-neutral-600 hover:border-emerald-500/50 hover:text-neutral-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-400 dark:hover:text-neutral-100'
                }`}
              >
                {lens}
              </button>
            ))}
          </div>

          {/* Animated Lens Tagline & Bio */}
          <div className="mt-4 min-h-[126px] sm:min-h-[108px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleLens}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <p className="text-2xl font-semibold tracking-tight text-neutral-800 sm:text-[1.75rem] dark:text-neutral-100">
                  <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 bg-clip-text text-transparent dark:from-emerald-300 dark:via-emerald-400 dark:to-teal-300">
                    {activeLens.tagline}
                  </span>
                </p>
                <p className="mt-2.5 max-w-[66ch] text-sm leading-relaxed text-neutral-600 sm:text-base lg:text-[1.05rem] dark:text-neutral-400">
                  {activeLens.summary}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            <MagneticButton
              href="#projects"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 dark:bg-emerald-400 dark:text-neutral-950 dark:shadow-[0_0_28px_rgba(56,189,248,0.28)] dark:hover:bg-emerald-300"
            >
              <span>Things I&apos;ve Built</span>
              <ArrowDownRight size={16} weight="bold" />
            </MagneticButton>

            <MagneticButton
              href="/Gaurav_Gautam_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-emerald-600/35 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-700 transition-colors hover:border-emerald-600/60 hover:bg-emerald-500/15 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-300 dark:hover:border-emerald-400/70 dark:hover:bg-emerald-400/20"
            >
              <FilePdf size={16} weight="regular" />
              <span>Resume</span>
            </MagneticButton>

            <MagneticButton
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:border-emerald-600/50 hover:text-emerald-700 dark:border-neutral-200/15 dark:bg-white/[0.04] dark:text-neutral-100 dark:hover:border-emerald-400/50 dark:hover:bg-white/[0.08]"
            >
              <GithubLogo size={16} weight="regular" />
              <span>GitHub</span>
            </MagneticButton>

            <MagneticButton
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:border-emerald-600/50 hover:text-emerald-700 dark:border-neutral-200/15 dark:bg-white/[0.04] dark:text-neutral-100 dark:hover:border-emerald-400/50 dark:hover:bg-white/[0.08]"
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

        {/* Right Column (5 cols): Unified Interactive Portrait + Integrated 2-Tile Bar */}
        <motion.div
          style={reduce ? undefined : { y: portraitParallax }}
          initial={reduce ? false : { opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              className="pointer-events-none absolute -inset-5 rounded-3xl bg-emerald-400/15 blur-3xl"
              aria-hidden="true"
            />

            <motion.div
              ref={cardRef}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
              className="glass-panel relative overflow-hidden rounded-2xl p-3"
            >
              {/* Soft-vignetted Portrait */}
              <div className="relative aspect-[4/3.8] w-full overflow-hidden rounded-xl bg-neutral-950">
                <img
                  src={PROFILE.avatar}
                  alt="Gaurav Gautam portrait"
                  className="h-full w-full object-cover object-top contrast-[1.04] saturate-[1.04] transition-transform duration-700 hover:scale-[1.03]"
                />

                {!reduce && (
                  <motion.div
                    style={{ background: sheenBg }}
                    className="pointer-events-none absolute inset-0 mix-blend-screen"
                    aria-hidden="true"
                  />
                )}

                {/* Edge vignette so photo blends naturally into dark/glass frame */}
                <div
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.45)]"
                  aria-hidden="true"
                />
              </div>

              {/* Clean Identity Row */}
              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <div>
                  <p className="text-sm font-bold text-neutral-950 dark:text-neutral-100">
                    ML &amp; Systems Engineer
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-neutral-600 dark:text-neutral-400">
                    <MapPin size={12} className="text-emerald-700 dark:text-emerald-400" />
                    <span>IIT BBS · SRM University AP</span>
                  </p>
                </div>
                <span className="rounded-lg border border-emerald-600/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
                  9.49 CGPA
                </span>
              </div>

              {/* Integrated Interactive 2-Tile Bar Below Portrait */}
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-neutral-200 pt-3 dark:border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setPruningIdx((prev) => (prev + 1) % PRUNING_MODES.length)}
                  className="group flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-left transition-colors hover:border-emerald-500/50 active:scale-[0.98] dark:border-white/[0.08] dark:bg-white/[0.03]"
                >
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-600 dark:text-neutral-400">
                      <Flask size={12} className="text-emerald-700 dark:text-emerald-400" />
                      <span>CoFi {activePruning.ratio}</span>
                    </div>
                    <p className="mt-1 font-mono text-lg font-bold text-neutral-900 tabular-nums dark:text-white">
                      {activePruning.compression}
                    </p>
                    <p className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                      Tap ratio →
                    </p>
                  </div>
                </button>

                <a
                  href="#telemetry"
                  className="group flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-left transition-colors hover:border-emerald-500/50 dark:border-white/[0.08] dark:bg-white/[0.03]"
                >
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-600 dark:text-neutral-400">
                      <Code size={12} className="text-emerald-700 dark:text-emerald-400" />
                      <span>LeetCode · {live.lcStreak}d streak</span>
                    </div>
                    <p className="mt-1 font-mono text-lg font-bold text-neutral-900 tabular-nums dark:text-white">
                      {live.totalSolved} Solved
                    </p>
                    <p className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                      View live →
                    </p>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Single Kinetic Marquee Strip */}
      <div className="relative mt-8 w-full overflow-hidden border-y border-neutral-200 bg-white/80 py-3 dark:border-neutral-200/[0.08] dark:bg-neutral-950/70">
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
                    ? 'font-semibold text-emerald-700 dark:font-normal dark:text-emerald-400'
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
