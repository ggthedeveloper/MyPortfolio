import { useEffect, useState } from 'react';
import { Command, ArrowUpRight, House, List, Moon, Sun, X } from '@phosphor-icons/react';
import { RESUME_URL } from '../data/portfolioData';

interface NavbarProps {
  onOpenPalette: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Telemetry', href: '#telemetry' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
];

export function Navbar({ onOpenPalette, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#top');

  useEffect(() => {
    const updateActive = () => {
      const triggerY = Math.max(180, window.innerHeight * 0.38);
      let current = '#top';

      for (const item of NAV_LINKS) {
        const el = document.querySelector(item.href);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = item.href;
        }
      }

      setActiveHref(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveHref('#top');
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 w-full border-b border-amber-900/15 bg-[#fffcf2]/75 backdrop-blur-xl dark:border-amber-400/20 dark:bg-[#0d0a05]/75">
      <div className="mx-auto flex h-16 w-full max-w-[1760px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#top"
            onClick={scrollToTop}
            title="Back to top"
            className="flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-neutral-900 transition-colors hover:text-amber-600 dark:text-neutral-100 dark:hover:text-amber-400"
          >
            <span className="flex h-8 w-8 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#ffe08a] via-[#ffc83d] to-[#8a5a00] p-[1.5px] shadow-[0_0_12px_rgba(255,200,61,0.3)]">
              <img
                src={`${import.meta.env.BASE_URL}images/gaurav-avatar.jpg`}
                alt="Gaurav Gautam"
                className="h-full w-full rounded-full object-cover object-top"
              />
            </span>
            <span className="hidden sm:inline">Gaurav Gautam</span>
          </a>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="flex h-8 items-center gap-1.5 rounded-full border border-amber-900/15 bg-amber-500/[0.06] px-2.5 font-mono text-xs text-neutral-700 transition-colors hover:border-amber-600/50 hover:text-amber-700 active:scale-[0.98] sm:px-3 dark:border-amber-400/20 dark:bg-amber-400/[0.06] dark:text-neutral-300 dark:hover:border-amber-400/50 dark:hover:text-amber-300"
          >
            <Command size={14} weight="regular" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="hidden rounded-full bg-amber-500/10 px-1.5 py-0.5 text-[10px] text-neutral-600 sm:inline dark:bg-white/10 dark:text-neutral-400">
              ⌘K
            </kbd>
          </button>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={item.href === '#top' ? scrollToTop : () => setActiveHref(item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex items-center gap-1.5 whitespace-nowrap py-1 text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-[#9a6b00] dark:text-[#ffd76a] dark:drop-shadow-[0_0_10px_rgba(255,200,61,0.45)]'
                    : 'font-medium text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100'
                }`}
              >
                {item.href === '#top' && <House size={14} weight={isActive ? 'fill' : 'regular'} />}
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#b57d00] dark:bg-[#ffc83d] dark:shadow-[0_0_8px_#ffc83d]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            Resume
          </a>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <a
            href="#contact"
            aria-label="Get in touch"
            title="Get in touch"
            className="inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-amber-700 active:scale-[0.98] max-[340px]:h-9 max-[340px]:w-9 max-[340px]:px-0 max-[340px]:py-0 sm:px-4 sm:text-sm dark:bg-[#ffc83d] dark:text-[#0d0a05] dark:hover:bg-[#ffe08a]"
          >
            <span className="max-[340px]:hidden">Get in touch</span>
            <ArrowUpRight size={14} weight="bold" />
          </a>

          {/* Light / Dark Theme Toggle in Right Corner */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-900/15 bg-amber-500/[0.06] text-neutral-700 transition-colors hover:border-amber-600/50 hover:text-amber-700 active:scale-[0.96] dark:border-amber-400/20 dark:bg-amber-400/[0.06] dark:text-neutral-200 dark:hover:border-amber-400/50 dark:hover:text-amber-300"
          >
            {theme === 'dark' ? <Sun size={17} weight="regular" /> : <Moon size={17} weight="regular" />}
          </button>

          {/* Mobile / Tablet Nav Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-900/15 bg-amber-500/[0.06] text-neutral-700 transition-colors hover:border-amber-600/50 lg:hidden dark:border-amber-400/20 dark:bg-amber-400/[0.06] dark:text-neutral-200"
          >
            {mobileOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-amber-900/15 bg-[#fffcf2]/95 px-4 py-3 backdrop-blur-xl lg:hidden dark:border-amber-400/20 dark:bg-[#0d0a05]/95"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={
                    item.href === '#top'
                      ? scrollToTop
                      : () => {
                          setActiveHref(item.href);
                          setMobileOpen(false);
                        }
                  }
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-amber-500/15 font-semibold text-[#9a6b00] dark:bg-[#ffc83d]/15 dark:text-[#ffd76a]'
                      : 'font-medium text-neutral-700 hover:bg-neutral-200/60 dark:text-neutral-300 dark:hover:bg-white/[0.06]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-200/60 dark:text-neutral-300 dark:hover:bg-white/[0.06]"
            >
              Resume (PDF)
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
