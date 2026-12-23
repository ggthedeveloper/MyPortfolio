import { useState } from 'react';
import { Command, ArrowUpRight, List, Moon, Sun, X } from '@phosphor-icons/react';
import { RESUME_URL } from '../data/portfolioData';

interface NavbarProps {
  onOpenPalette: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Telemetry', href: '#telemetry' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
];

export function Navbar({ onOpenPalette, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-neutral-50/85 backdrop-blur-xl dark:border-white/[0.08] dark:bg-black/80">
      <div className="mx-auto flex h-16 w-full max-w-[1760px] items-center justify-between gap-2 px-5 sm:px-8 lg:px-12 xl:px-16">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-neutral-900 transition-colors hover:text-emerald-600 dark:text-neutral-100 dark:hover:text-emerald-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-600/30 bg-emerald-500/10 font-mono text-xs font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
            GG
          </span>
          <span className="hidden sm:inline">Gaurav Gautam</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              {item.label}
            </a>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-700 dark:font-medium dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            Resume
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 font-mono text-xs text-neutral-700 transition-colors hover:border-emerald-600/50 hover:text-emerald-700 active:scale-[0.98] dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300"
          >
            <Command size={14} weight="regular" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="hidden rounded bg-neutral-100 px-1.5 py-0.5 text-[10px] text-neutral-600 sm:inline dark:bg-white/10 dark:text-neutral-400">
              ⌘K
            </kbd>
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98] sm:px-4 sm:text-sm dark:bg-emerald-400 dark:text-neutral-950 dark:hover:bg-emerald-300"
          >
            <span>Get in touch</span>
            <ArrowUpRight size={14} weight="bold" />
          </a>

          {/* Light / Dark Theme Toggle in Right Corner */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-neutral-300 bg-white text-neutral-700 transition-colors hover:border-emerald-600/50 hover:text-emerald-700 active:scale-[0.96] dark:border-white/15 dark:bg-white/[0.05] dark:text-neutral-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
          >
            {theme === 'dark' ? <Sun size={17} weight="regular" /> : <Moon size={17} weight="regular" />}
          </button>

          {/* Mobile / Tablet Nav Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-neutral-300 bg-white text-neutral-700 transition-colors hover:border-emerald-600/50 lg:hidden dark:border-white/15 dark:bg-white/[0.05] dark:text-neutral-200"
          >
            {mobileOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-neutral-200 bg-neutral-50 px-4 py-3 lg:hidden dark:border-white/[0.08] dark:bg-neutral-950"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-200/60 dark:text-neutral-300 dark:hover:bg-white/[0.06]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/10 dark:text-emerald-400"
            >
              Resume (PDF)
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
