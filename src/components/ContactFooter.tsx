import { useState } from 'react';
import { Check, Copy, EnvelopeSimple, GithubLogo, LinkedinLogo, Code, Phone } from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SpotlightCard } from './SpotlightCard';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="border-t border-neutral-200 dark:border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <SpotlightCard className="glass-panel rounded-2xl p-6 sm:p-10">
          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex items-center gap-5">
              <div className="relative shrink-0 rounded-full bg-gradient-to-br from-[#ffe08a] via-[#ffc83d] to-[#8a5a00] p-[2px] shadow-[0_0_24px_rgba(255,200,61,0.32)]">
                <img
                  src={`${import.meta.env.BASE_URL}images/gaurav-avatar.jpg`}
                  alt="Stylized avatar of Gaurav Gautam"
                  className="h-20 w-20 rounded-full object-cover object-top sm:h-24 sm:w-24"
                />
                <span
                  className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#0d0a05] bg-[#ffc83d] shadow-[0_0_8px_#ffc83d]"
                  title="Open to Opportunities"
                />
              </div>
              <div>
                <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
                  Open to Opportunities
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-neutral-950 dark:text-neutral-100 sm:text-3xl">
                  Let&apos;s build something impactful together.
                </h2>
                <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  Available for Software Engineering, AI/ML, full-stack systems, and research
                  roles, as well as engineering collaborations and technical discussions.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-700 dark:bg-amber-400 dark:text-neutral-950 dark:hover:bg-amber-300"
              >
                <EnvelopeSimple size={17} weight="bold" />
                <span>Get in touch</span>
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-neutral-300 dark:border-white/15 bg-white dark:bg-white/[0.04] px-4 py-3 font-mono text-xs text-neutral-900 dark:text-neutral-200 transition-colors hover:border-amber-500/50 sm:px-5"
              >
                {copied ? (
                  <Check size={15} className="shrink-0 text-amber-700 dark:text-amber-400" />
                ) : (
                  <Copy size={15} className="shrink-0" />
                )}
                <span className="truncate">{copied ? 'Copied email' : PROFILE.email}</span>
              </button>
            </div>
          </div>
        </SpotlightCard>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-neutral-200 dark:border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-neutral-600 dark:text-neutral-400">
            <span>Gaurav Gautam · SRM University AP · Amaravati, India</span>
            <a
              href={`tel:${PROFILE.phone}`}
              className="inline-flex items-center gap-1 transition-colors hover:text-amber-700 dark:hover:text-amber-400"
            >
              <Phone size={13} />
              <span>{PROFILE.phone}</span>
            </a>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-700 dark:text-neutral-400 transition-colors hover:text-amber-700 dark:hover:text-amber-400"
            >
              <GithubLogo size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-700 dark:text-neutral-400 transition-colors hover:text-amber-700 dark:hover:text-amber-400"
            >
              <Code size={16} />
              <span>LeetCode</span>
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-700 dark:text-neutral-400 transition-colors hover:text-amber-700 dark:hover:text-amber-400"
            >
              <LinkedinLogo size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
