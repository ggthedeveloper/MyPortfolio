import { useState, useRef, useEffect, type ReactNode } from 'react';
import { LEETCODE_FALLBACK, PROFILE, RESUME_URL } from '../data/portfolioData';
import { useLiveProfiles } from '../hooks/useLiveProfiles';

interface TerminalLine {
  id: number;
  cmd?: string;
  output: ReactNode[];
}

export function InteractiveTerminal() {
  const live = useLiveProfiles();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: 1,
      cmd: 'whoami',
      output: [
        <span key="w1">
          <span className="font-semibold text-[#4ec9b0]">{PROFILE.name}</span>{' '}
          <span className="text-[#858585]">({PROFILE.handle})</span>{' '}
          <span className="text-[#c586c0]">·</span>{' '}
          <span className="text-[#9cdcfe]">B.Tech CSE @ SRM-AP</span>{' '}
          <span className="text-[#b5cea8]">(9.49 CGPA)</span>
        </span>,
        <span key="w2">
          <span className="text-[#dcdcaa]">Ex-ML/DL Research Intern</span>{' '}
          <span className="text-[#858585]">@</span>{' '}
          <span className="text-[#ce9178]">IIT Bhubaneswar</span>{' '}
          <span className="text-[#c586c0]">·</span>{' '}
          <span className="text-[#d4d4d4]">Coding Club Convenor</span>
        </span>,
      ],
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const commands: Record<string, () => ReactNode[]> = {
    help: () => [
      <span key="h1">
        <span className="text-[#569cd6]">commands:</span>{' '}
        <span className="text-[#dcdcaa]">whoami</span>,{' '}
        <span className="text-[#dcdcaa]">pruning</span>,{' '}
        <span className="text-[#dcdcaa]">projects</span>,{' '}
        <span className="text-[#dcdcaa]">leetcode</span>,{' '}
        <span className="text-[#dcdcaa]">github</span>,{' '}
        <span className="text-[#dcdcaa]">resume</span>,{' '}
        <span className="text-[#dcdcaa]">clear</span>
      </span>,
    ],
    whoami: () => [
      <span key="w1">
        <span className="font-semibold text-[#4ec9b0]">{PROFILE.name}</span>{' '}
        <span className="text-[#858585]">({PROFILE.handle})</span>{' '}
        <span className="text-[#c586c0]">·</span>{' '}
        <span className="text-[#9cdcfe]">B.Tech CSE @ SRM-AP</span>{' '}
        <span className="text-[#b5cea8]">(9.49 CGPA)</span>
      </span>,
      <span key="w2">
        <span className="text-[#dcdcaa]">Ex-ML/DL Research Intern</span>{' '}
        <span className="text-[#858585]">@</span>{' '}
        <span className="text-[#ce9178]">IIT Bhubaneswar</span>{' '}
        <span className="text-[#c586c0]">·</span>{' '}
        <span className="text-[#d4d4d4]">Coding Club Convenor</span>
      </span>,
    ],
    pruning: () => [
      <span key="p0" className="font-semibold text-[#c586c0]">
        CoFi Structured Pruning (IIT Bhubaneswar):
      </span>,
      <span key="p1">
        {'  '}
        <span className="text-[#b5cea8]">50%</span>{' '}
        <span className="text-[#9cdcfe]">sparsity</span>{' '}
        <span className="text-[#858585]">→</span>{' '}
        <span className="text-[#d4d4d4]">within</span>{' '}
        <span className="text-[#b5cea8]">1.14 pts</span>{' '}
        <span className="text-[#d4d4d4]">acc</span>{' '}
        <span className="text-[#4ec9b0]">(1.19–1.57× speedup)</span>
      </span>,
      <span key="p2">
        {'  '}
        <span className="text-[#b5cea8]">75%</span>{' '}
        <span className="text-[#9cdcfe]">sparsity</span>{' '}
        <span className="text-[#858585]">→</span>{' '}
        <span className="text-[#ffc83d]">3.8× compression</span>,{' '}
        <span className="text-[#4ec9b0]">1.89× speedup</span>{' '}
        <span className="text-[#d4d4d4]">on SST-2</span>{' '}
        <span className="text-[#b5cea8]">(91.06%)</span>
      </span>,
    ],
    projects: () => [
      <span key="pr1">
        <span className="text-[#569cd6]">01.</span>{' '}
        <span className="font-semibold text-[#dcdcaa]">TakeNotes</span>{' '}
        <span className="text-[#858585]">-</span>{' '}
        <span className="text-[#d4d4d4]">Hybrid FTS5 + Vector RRF study workspace</span>
      </span>,
      <span key="pr2">
        <span className="text-[#569cd6]">02.</span>{' '}
        <span className="font-semibold text-[#dcdcaa]">TEJVION AI</span>{' '}
        <span className="text-[#858585]">-</span>{' '}
        <span className="text-[#d4d4d4]">Voice + gesture AI assistant</span>{' '}
        <span className="text-[#b5cea8]">(393 tests)</span>
      </span>,
      <span key="pr3">
        <span className="text-[#569cd6]">03.</span>{' '}
        <span className="font-semibold text-[#dcdcaa]">VarshaPurvanuman</span>{' '}
        <span className="text-[#858585]">-</span>{' '}
        <span className="text-[#d4d4d4]">SIH26080 rainfall ML</span>{' '}
        <span className="text-[#4ec9b0]">(-11.7% RMSE, -64.8% bias)</span>
      </span>,
      <span key="pr4">
        <span className="text-[#569cd6]">04.</span>{' '}
        <span className="font-semibold text-[#dcdcaa]">DrainSense AI</span>{' '}
        <span className="text-[#858585]">-</span>{' '}
        <span className="text-[#d4d4d4]">810-cell urban flood early warning</span>{' '}
        <span className="text-[#ce9178]">(XGBoost)</span>
      </span>,
    ],
    leetcode: () => [
      <span key="l1">
        <span className="font-semibold text-[#ffc83d]">LeetCode</span>{' '}
        <span className="text-[#858585]">({LEETCODE_FALLBACK.username}):</span>{' '}
        <span className="font-semibold text-[#b5cea8]">{live.totalSolved} solved</span>{' '}
        <span className="text-[#858585]">(</span>
        <span className="text-[#4ec9b0]">E:{live.easy}</span>{' '}
        <span className="text-[#dcdcaa]">M:{live.medium}</span>{' '}
        <span className="text-[#f48771]">H:{live.hard}</span>
        <span className="text-[#858585]">)</span>
      </span>,
      <span key="l2">
        {'  '}
        <span className="text-[#9cdcfe]">Rank:</span>{' '}
        <span className="text-[#d4d4d4]">#{live.ranking.toLocaleString()}</span>{' '}
        <span className="text-[#858585]">·</span>{' '}
        <span className="text-[#9cdcfe]">Max Streak:</span>{' '}
        <span className="text-[#b5cea8]">{live.lcStreak}d</span>
      </span>,
    ],
    github: () => [
      <span key="g1">
        <span className="font-semibold text-[#c586c0]">GitHub</span>{' '}
        <span className="text-[#858585]">({PROFILE.handle}):</span>{' '}
        <span className="text-[#b5cea8]">{live.repoCount}</span>{' '}
        <span className="text-[#d4d4d4]">public repos</span>{' '}
        <span className="text-[#858585]">·</span>{' '}
        <span className="text-[#4ec9b0]">{live.totalLastYear}</span>{' '}
        <span className="text-[#d4d4d4]">contributions (1y)</span>
      </span>,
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
      window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
      setHistory((prev) => [
        ...prev,
        {
          id: Date.now(),
          cmd,
          output: [
            <span key="r1" className="text-[#4ec9b0]">
              Opening Gaurav_Gautam_Resume.pdf in a new tab...
            </span>,
          ],
        },
      ]);
      return;
    }
    const handler = commands[cmd];
    const output = handler
      ? handler()
      : [
          <span key="err" className="text-[#f48771]">
            zsh: command not found: <span className="font-semibold">{cmd}</span>. Try &quot;help&quot;.
          </span>,
        ];
    setHistory((prev) => [...prev.slice(-4), { id: Date.now(), cmd, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-amber-900/20 bg-[#1e1e1e] font-mono text-xs shadow-[0_20px_50px_rgba(0,0,0,0.45)] dark:border-amber-400/25">
      {/* macOS + VS Code Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#252526] px-3.5 py-2.5">
        <div className="flex items-center gap-3">
          {/* macOS Traffic Lights */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-[11px] font-medium text-[#cccccc]">
            zsh — <span className="text-[#4ec9b0]">gaurav@MacBook</span>:
            <span className="text-[#569cd6]">~/portfolio</span>
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['pruning', 'projects', 'leetcode', 'help'].map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => runCommand(quick)}
              className="rounded-md border border-white/10 bg-[#2d2d2d] px-2 py-0.5 text-[10px] font-medium text-[#cccccc] transition-colors hover:border-[#ffc83d]/50 hover:text-[#ffc83d]"
            >
              {quick}
            </button>
          ))}
        </div>
      </div>

      {/* VS Code Integrated Terminal Output */}
      <div
        ref={scrollRef}
        className="h-36 space-y-2.5 overflow-y-auto bg-[#1e1e1e] px-4 py-3 text-[#d4d4d4]"
      >
        {history.length === 0 ? (
          <p className="text-[#858585]">
            Terminal cleared. Type &quot;help&quot; or click a command above.
          </p>
        ) : (
          history.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.cmd && (
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-[#4ec9b0]">gaurav</span>
                  <span className="text-[#858585]">:</span>
                  <span className="text-[#569cd6]">~/portfolio</span>
                  <span className="text-[#ffc83d]">❯</span>
                  <span className="font-medium text-[#dcdcaa]">{entry.cmd}</span>
                </div>
              )}
              {entry.output.map((line, i) => (
                <p key={i} className="whitespace-pre-wrap leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          ))
        )}
      </div>

      {/* VS Code Terminal Input Prompt */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-1.5 border-t border-white/[0.08] bg-[#181818] px-4 py-2.5"
      >
        <span className="font-semibold text-[#4ec9b0]">gaurav</span>
        <span className="text-[#858585]">:</span>
        <span className="text-[#569cd6]">~/portfolio</span>
        <span className="text-[#ffc83d]">❯</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type a command (e.g. pruning, projects)..."
          aria-label="Interactive portfolio terminal"
          className="w-full bg-transparent text-[#dcdcaa] placeholder:text-[#6a6a6a] focus:outline-none"
        />
      </form>
    </div>
  );
}
