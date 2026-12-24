import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PrunedNetSvg } from './components/PrunedNetSvg';
import { RagPipelineSvg } from './components/RagPipelineSvg';
import { ResearchSection } from './components/ResearchSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TelemetrySection } from './components/TelemetrySection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactFooter } from './components/ContactFooter';
import { CommandPalette } from './components/CommandPalette';
import { IntroLoader } from './components/IntroLoader';

export function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-theme-v2');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme-v2', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-[100dvh] text-[#241a05] transition-colors duration-200 dark:text-[#f6f5ff]">
      {/* Drifting ambient amber orbs */}
      <div className="bg-orbs" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <IntroLoader />
      <div className="noise-overlay pointer-events-none fixed inset-0 z-30" aria-hidden="true" />

      {!reduce && (
        <motion.div
          style={{ scaleX }}
          className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-amber-600 dark:bg-[#ffc83d]"
          aria-hidden="true"
        />
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-amber-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-[#ffc83d] dark:focus:text-[#0d0a05]"
      >
        Skip to content
      </a>

      <Navbar
        onOpenPalette={() => setPaletteOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main id="main-content" className="relative z-10 pt-16">
        <HeroSection />

        {/* Animated Pruned Neural Network & Hybrid RAG Simulations */}
        <section className="mx-auto w-full max-w-[1760px] px-5 pt-6 pb-2 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <PrunedNetSvg />
            <RagPipelineSvg />
          </div>
        </section>

        <ResearchSection />
        <ProjectsSection />
        <TelemetrySection />
        <ExperienceSection />
      </main>

      <ContactFooter />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}

export default App;
