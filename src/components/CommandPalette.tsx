import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Copy, MagnifyingGlass, X } from '@phosphor-icons/react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { useLiveProfiles } from '../hooks/useLiveProfiles';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const live = useLiveProfiles();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions = [
    {
      id: 'copy-email',
      label: copied ? 'Copied email to clipboard' : `Copy email (${PROFILE.email})`,
      tag: 'Action',
      onSelect: () => {
        navigator.clipboard?.writeText(PROFILE.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      },
    },
    {
      id: 'resume',
      label: 'Open Resume (PDF)',
      tag: 'Document',
      onSelect: () => window.open('/Gaurav_Gautam_Resume.pdf', '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'github',
      label: 'Open GitHub Profile (ggthedeveloper)',
      tag: 'External',
      onSelect: () => window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'leetcode',
      label: `Open LeetCode Profile (${live.totalSolved} Solved)`,
      tag: 'External',
      onSelect: () => window.open(PROFILE.links.leetcode, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'section-research',
      label: 'Jump to Research Section',
      tag: 'Section',
      onSelect: () => document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      id: 'section-projects',
      label: 'Jump to Projects Section',
      tag: 'Section',
      onSelect: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      id: 'section-stack',
      label: 'Jump to Technical Stack',
      tag: 'Section',
      onSelect: () => document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      id: 'linkedin',
      label: 'Open LinkedIn Profile',
      tag: 'External',
      onSelect: () => window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer'),
    },
    ...PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `${p.title}: ${p.tagline}`,
      tag: p.category,
      onSelect: () =>
        window.open(p.demoUrl || p.githubUrl, '_blank', 'noopener,noreferrer'),
    })),
  ].filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-lg overflow-hidden rounded-xl"
          >
            <div className="flex items-center gap-3 border-b border-neutral-200 dark:border-white/10 px-4 py-3">
              <MagnifyingGlass size={18} className="text-neutral-700 dark:text-neutral-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, links, or actions..."
                aria-label="Search command palette"
                className="w-full bg-transparent text-sm text-neutral-950 dark:text-neutral-100 placeholder:text-neutral-600 dark:text-neutral-600 dark:text-neutral-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded p-1 text-neutral-700 dark:text-neutral-400 hover:bg-white/10 hover:text-neutral-950 dark:text-neutral-100"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {actions.length === 0 ? (
                <p className="px-3 py-6 text-center font-mono text-xs text-neutral-600 dark:text-neutral-600 dark:text-neutral-500">
                  No matching commands found.
                </p>
              ) : (
                actions.map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => {
                      action.onSelect();
                      if (action.id !== 'copy-email') onClose();
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-neutral-900 dark:text-neutral-200 transition-colors hover:bg-emerald-400/10 hover:text-emerald-700 dark:text-emerald-300"
                  >
                    <span className="truncate">{action.label}</span>
                    <span className="flex shrink-0 items-center gap-1 font-mono text-[11px] text-neutral-600 dark:text-neutral-600 dark:text-neutral-500">
                      {action.id === 'copy-email' ? (
                        <Copy size={13} />
                      ) : (
                        <ArrowUpRight size={13} />
                      )}
                      <span>{action.tag}</span>
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
