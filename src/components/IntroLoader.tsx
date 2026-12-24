import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const FIRST_NAME = ['G', 'A', 'U', 'R', 'A', 'V'];
const LAST_NAME = ['G', 'A', 'U', 'T', 'A', 'M'];

export function IntroLoader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(() => !reduce);
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    if (reduce) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 1450;
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const timer = setTimeout(dismiss, 1750);
    const onKey = () => dismiss();
    window.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [visible, reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.95 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          onClick={dismiss}
          role="dialog"
          aria-label="Portfolio intro animation"
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#0d0a05] px-4 text-center"
        >
          {/* Ambient Golden Aura */}
          <div
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-amber-500/20 blur-[110px]"
            aria-hidden="true"
          />

          {/* 3D Cartoon Avatar Badge (replacing GG) */}
          <motion.div
            initial={{ scale: 0.78, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-6 rounded-full bg-gradient-to-br from-[#ffe08a] via-[#ffc83d] to-[#8a5a00] p-[2.5px] shadow-[0_0_36px_rgba(255,200,61,0.38)]"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/gaurav-avatar.jpg`}
              alt="Gaurav Gautam avatar"
              className="h-24 w-24 rounded-full object-cover object-top sm:h-28 sm:w-28"
            />
          </motion.div>

          {/* Staggered Kinetic Name Reveal */}
          <div className="relative flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-sans text-3xl font-bold tracking-[0.18em] text-white sm:text-5xl">
            <div className="flex items-center gap-1 sm:gap-1.5">
              {FIRST_NAME.map((char, idx) => (
                <motion.span
                  key={`f-${idx}`}
                  initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.35, delay: 0.1 + idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
            <div className="flex items-center gap-1 text-amber-400 sm:gap-1.5">
              {LAST_NAME.map((char, idx) => (
                <motion.span
                  key={`l-${idx}`}
                  initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.35, delay: 0.34 + idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.35 }}
            className="mt-4 font-mono text-[11px] uppercase tracking-[0.26em] text-neutral-400"
          >
            AI/ML · Systems · Full-Stack
          </motion.p>

          {/* Boot Progress Bar */}
          <div className="mt-8 w-52 sm:w-64">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-neutral-500">
              <span>INITIALIZING PORTFOLIO</span>
              <span className="text-amber-400 tabular-nums">{progress}%</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <p className="mt-8 font-mono text-[10px] uppercase tracking-widest text-neutral-600">
            Click or press any key to skip
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
