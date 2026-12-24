const RAG_EDGES: Array<{ x1: number; y1: number; x2: number; y2: number; on: boolean }> = [
  // Inputs -> Sparse & Dense Retrievers
  { x1: 66, y1: 108, x2: 206, y2: 88, on: true },
  { x1: 66, y1: 108, x2: 206, y2: 212, on: true },
  { x1: 66, y1: 200, x2: 206, y2: 88, on: true },
  { x1: 66, y1: 200, x2: 206, y2: 212, on: true },

  // Retrievers -> RRF Fusion
  { x1: 206, y1: 88, x2: 364, y2: 150, on: true },
  { x1: 206, y1: 212, x2: 364, y2: 150, on: true },

  // RRF Fusion -> Cited Answer (active) & Decline Gate (pruned/faint)
  { x1: 364, y1: 150, x2: 526, y2: 104, on: true },
  { x1: 364, y1: 150, x2: 526, y2: 212, on: false },
];

const RAG_NODES: Array<{ cx: number; cy: number; label: string; sub?: string }> = [
  { cx: 66, cy: 108, label: 'PDF / Audio' },
  { cx: 66, cy: 200, label: 'User Query' },
  { cx: 206, cy: 88, label: 'FTS5 Sparse' },
  { cx: 206, cy: 212, label: 'Vector Dense' },
  { cx: 364, cy: 150, label: 'RRF Fusion' },
  { cx: 526, cy: 104, label: 'Cited Note' },
  { cx: 526, cy: 212, label: 'Decline Gate' },
];

export function RagPipelineSvg() {
  return (
    <div className="w-full">
      <svg
        className="glass-panel net rounded-3xl"
        viewBox="0 0 600 320"
        role="img"
        aria-label="Illustration of Hybrid FTS5 and Vector RRF retrieval pipeline"
      >
        {RAG_EDGES.map((edge, idx) => (
          <line
            key={idx}
            className={edge.on ? 'on' : 'off'}
            x1={edge.x1}
            y1={edge.y1}
            x2={edge.x2}
            y2={edge.y2}
          />
        ))}
        {RAG_NODES.map((node) => (
          <g key={node.label}>
            <circle cx={node.cx} cy={node.cy} r={9} />
            <text
              x={node.cx}
              y={node.cy + 27}
              textAnchor="middle"
              className="fill-[#4d3f1e] font-mono text-[11px] font-medium dark:fill-[#e8dcc0]"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
      <p className="mt-2 text-center text-xs text-[#4d3f1e] dark:text-[#e8dcc0]">
        Hybrid RAG pipeline: FTS5 + Vector RRF retrieves cited evidence and declines unsupported queries.
      </p>
    </div>
  );
}
