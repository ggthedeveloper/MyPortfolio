import { useState, useRef, useEffect } from 'react';
import { TerminalWindow } from '@phosphor-icons/react';
import { LEETCODE_FALLBACK, PROFILE } from '../data/portfolioData';
import { useLiveProfiles } from '../hooks/useLiveProfiles';

interface TerminalLine {
  id: number;
  cmd?: string;
  output: string[];
}

export function InteractiveTerminal() {
  const live = useLiveProfiles();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: 1,
      cmd: 'whoami',
      output: [
        `${PROFILE.name} (${PROFILE.handle}) · B.Tech CSE @ SRM-AP (9.49 CGPA)`,
        'Ex-ML/DL Research Intern @ IIT Bhubaneswar · Coding Club Convenor',
      ],
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const commands: Record<string, () => string[]> = {
    help: () => ['Commands: whoami, pruning, projects, leetcode, github, resume, clear'],
    whoami: () => [
      `${PROFILE.name} (${PROFILE.handle}) · B.Tech CSE @ SRM-AP (9.49 CGPA)`,
      'Ex-ML/DL Research Intern @ IIT Bhubaneswar · Coding Club Convenor',
    ],
    pruning: () => [
      'CoFi Structured Pruning (IIT Bhubaneswar):',
      '  50% sparsity -> within 1.14 pts acc (1.19-1.57x speedup)',
      '  75% sparsity -> 3.8x compression, 1.89x speedup on SST-2 (91.06%)',
    ],
    projects: () => [
      '01. TakeNotes         - Hybrid FTS5 + Vector RRF study workspace',
      '02. TEJVION AI        - Voice + gesture AI assistant (393 tests)',
      '03. VarshaPurvanuman  - SIH26080 rainfall ML (-11.7% RMSE, -64.8% bias)',
      '04. DrainSense AI     - 810-cell urban flood early warning (XGBoost)',
    ],
    leetcode: () => [
      `LeetCode (${LEETCODE_FALLBACK.username}): ${live.totalSolved} solved (E:${live.easy} M:${live.medium} H:${live.hard})`,
      `  Profile Rank: #${live.ranking.toLocaleString()} · Max Streak: ${live.lcStreak}d`,
    ],
    github: () => [
      `GitHub (${PROFILE.handle}): ${live.repoCount} public repos · ${live.totalLastYear} contributions (1y)`,
    ],
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    if (cmd === 'resume') {
      window.open('/Gaurav_Gautam_Resume.pdf', '_blank', 'noopener,noreferrer');
      setHistory((prev) => [
        ...prev,
        { id: Date.now(), cmd, output: ['Opening Gaurav_Gautam_Resume.pdf in a new tab...'] },
      ]);
      return;
    }
    const handler = commands[cmd];
    const output = handler ? handler() : [`zsh: command not found: ${cmd}. Try "help".`];
    setHistory((prev) => [...prev.slice(-4), { id: Date.now(), cmd, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className="overflow-hidden rounded-xl border border-neutral-300 bg-white font-mono text-xs shadow-sm dark:border-white/[0.12] dark:bg-[#090b0e] dark:shadow-2xl">
      {/* Terminal Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 bg-neutral-100 px-4 py-2.5 dark:border-white/[0.08] dark:bg-neutral-950">
        <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
          <TerminalWindow size={15} className="text-emerald-600 dark:text-emerald-400" />
          <span className="font-medium">zsh · gaurav@portfolio:~</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['pruning', 'projects', 'leetcode', 'help'].map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => runCommand(quick)}
              className="rounded-md border border-neutral-300 bg-white px-2 py-0.5 text-[10px] font-medium text-neutral-700 transition-colors hover:border-emerald-600/50 hover:text-emerald-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
            >
              {quick}
            </button>
          ))}
        </div>
      </div>

      {/* Output Area */}
      <div
        ref={scrollRef}
        className="h-36 space-y-2.5 overflow-y-auto bg-white px-4 py-3 dark:bg-[#07090c]"
      >
        {history.length === 0 ? (
          <p className="text-neutral-400 dark:text-neutral-500">
            Terminal cleared. Type &quot;help&quot; or click a command above.
          </p>
        ) : (
          history.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.cmd && (
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    gaurav@dev
                  </span>
                  <span className="text-neutral-400 dark:text-neutral-500">:~$</span>
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">
                    {entry.cmd}
                  </span>
                </div>
              )}
              {entry.output.map((line, i) => (
                <p
                  key={i}
                  className="whitespace-pre-wrap leading-relaxed text-neutral-700 dark:text-neutral-300"
                >
                  {line}
                </p>
              ))}
            </div>
          ))
        )}
      </div>

      {/* Input Prompt */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-1.5 border-t border-neutral-200 bg-neutral-50 px-4 py-2.5 dark:border-white/[0.08] dark:bg-neutral-950"
      >
        <span className="font-semibold text-emerald-700 dark:text-emerald-400">gaurav@dev</span>
        <span className="text-neutral-400 dark:text-neutral-500">:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type a command (e.g. pruning, projects)..."
          aria-label="Interactive portfolio terminal"
          className="w-full bg-transparent text-neutral-900 placeholder:text-neutral-500 focus:outline-none dark:text-neutral-100 dark:placeholder:text-neutral-500"
        />
      </form>
    </div>
  );
}
