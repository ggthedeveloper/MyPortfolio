import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, Code, Cpu, FilePdf, Flask, FolderOpen, House, LinkedinLogo } from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolioData';

const DOCK_ITEMS = [
  { label: 'Home', href: '#top', icon: House },
  { label: 'Research', href: '#research', icon: Flask },
  { label: 'Projects', href: '#projects', icon: FolderOpen },
  { label: 'Telemetry', href: '#telemetry', icon: Code },
  { label: 'Experience', href: '#experience', icon: Briefcase },
  { label: 'Stack', href: '#stack', icon: Cpu },
  { label: 'Resume', href: '/Gaurav_Gautam_Resume.pdf', icon: FilePdf, external: true },
  { label: 'LinkedIn', href: PROFILE.links.linkedin, icon: LinkedinLogo, external: true },
];

export function FloatingDock() {
  const reduce = useReducedMotion();

  return (
    <nav
      aria-label="Quick dock"
      className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 sm:block"
    >
      <div className="glass-panel flex items-center gap-1.5 rounded-full px-3 py-2">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              aria-label={item.label}
              title={item.label}
              whileHover={reduce ? undefined : { y: -4, scale: 1.15 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-emerald-500/15 hover:text-emerald-700 dark:text-neutral-300 dark:hover:bg-emerald-400/15 dark:hover:text-emerald-300"
            >
              <Icon size={18} weight="regular" />
            </motion.a>
          );
        })}
      </div>
    </nav>
  );
}
