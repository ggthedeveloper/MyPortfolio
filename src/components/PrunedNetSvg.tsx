const EDGES: Array<{ x1: number; y1: number; x2: number; y2: number; on: boolean }> = [
  // Layer 1 (x=30) -> Layer 2 (x=210)
  { x1: 30, y1: 88, x2: 210, y2: 40, on: true },
  { x1: 30, y1: 88, x2: 210, y2: 88, on: true },
  { x1: 30, y1: 88, x2: 210, y2: 136, on: false },
  { x1: 30, y1: 88, x2: 210, y2: 184, on: true },
  { x1: 30, y1: 88, x2: 210, y2: 232, on: true },
  { x1: 30, y1: 88, x2: 210, y2: 280, on: false },

  { x1: 30, y1: 136, x2: 210, y2: 40, on: false },
  { x1: 30, y1: 136, x2: 210, y2: 88, on: false },
  { x1: 30, y1: 136, x2: 210, y2: 136, on: false },
  { x1: 30, y1: 136, x2: 210, y2: 184, on: true },
  { x1: 30, y1: 136, x2: 210, y2: 232, on: false },
  { x1: 30, y1: 136, x2: 210, y2: 280, on: true },

  { x1: 30, y1: 184, x2: 210, y2: 40, on: true },
  { x1: 30, y1: 184, x2: 210, y2: 88, on: true },
  { x1: 30, y1: 184, x2: 210, y2: 136, on: true },
  { x1: 30, y1: 184, x2: 210, y2: 184, on: false },
  { x1: 30, y1: 184, x2: 210, y2: 232, on: false },
  { x1: 30, y1: 184, x2: 210, y2: 280, on: false },

  { x1: 30, y1: 232, x2: 210, y2: 40, on: false },
  { x1: 30, y1: 232, x2: 210, y2: 88, on: true },
  { x1: 30, y1: 232, x2: 210, y2: 136, on: false },
  { x1: 30, y1: 232, x2: 210, y2: 184, on: false },
  { x1: 30, y1: 232, x2: 210, y2: 232, on: false },
  { x1: 30, y1: 232, x2: 210, y2: 280, on: false },

  // Layer 2 (x=210) -> Layer 3 (x=390)
  { x1: 210, y1: 40, x2: 390, y2: 40, on: false },
  { x1: 210, y1: 40, x2: 390, y2: 88, on: true },
  { x1: 210, y1: 40, x2: 390, y2: 136, on: false },
  { x1: 210, y1: 40, x2: 390, y2: 184, on: false },
  { x1: 210, y1: 40, x2: 390, y2: 232, on: false },
  { x1: 210, y1: 40, x2: 390, y2: 280, on: true },

  { x1: 210, y1: 88, x2: 390, y2: 40, on: false },
  { x1: 210, y1: 88, x2: 390, y2: 88, on: true },
  { x1: 210, y1: 88, x2: 390, y2: 136, on: false },
  { x1: 210, y1: 88, x2: 390, y2: 184, on: false },
  { x1: 210, y1: 88, x2: 390, y2: 232, on: false },
  { x1: 210, y1: 88, x2: 390, y2: 280, on: false },

  { x1: 210, y1: 136, x2: 390, y2: 40, on: false },
  { x1: 210, y1: 136, x2: 390, y2: 88, on: false },
  { x1: 210, y1: 136, x2: 390, y2: 136, on: false },
  { x1: 210, y1: 136, x2: 390, y2: 184, on: false },
  { x1: 210, y1: 136, x2: 390, y2: 232, on: false },
  { x1: 210, y1: 136, x2: 390, y2: 280, on: false },

  { x1: 210, y1: 184, x2: 390, y2: 40, on: false },
  { x1: 210, y1: 184, x2: 390, y2: 88, on: false },
  { x1: 210, y1: 184, x2: 390, y2: 136, on: true },
  { x1: 210, y1: 184, x2: 390, y2: 184, on: false },
  { x1: 210, y1: 184, x2: 390, y2: 232, on: false },
  { x1: 210, y1: 184, x2: 390, y2: 280, on: true },

  { x1: 210, y1: 232, x2: 390, y2: 40, on: true },
  { x1: 210, y1: 232, x2: 390, y2: 88, on: false },
  { x1: 210, y1: 232, x2: 390, y2: 136, on: false },
  { x1: 210, y1: 232, x2: 390, y2: 184, on: false },
  { x1: 210, y1: 232, x2: 390, y2: 232, on: false },
  { x1: 210, y1: 232, x2: 390, y2: 280, on: false },

  { x1: 210, y1: 280, x2: 390, y2: 40, on: false },
  { x1: 210, y1: 280, x2: 390, y2: 88, on: true },
  { x1: 210, y1: 280, x2: 390, y2: 136, on: false },
  { x1: 210, y1: 280, x2: 390, y2: 184, on: true },
  { x1: 210, y1: 280, x2: 390, y2: 232, on: false },
  { x1: 210, y1: 280, x2: 390, y2: 280, on: true },

  // Layer 3 (x=390) -> Layer 4 (x=570)
  { x1: 390, y1: 40, x2: 570, y2: 112, on: false },
  { x1: 390, y1: 40, x2: 570, y2: 160, on: false },
  { x1: 390, y1: 40, x2: 570, y2: 208, on: false },

  { x1: 390, y1: 88, x2: 570, y2: 112, on: false },
  { x1: 390, y1: 88, x2: 570, y2: 160, on: false },
  { x1: 390, y1: 88, x2: 570, y2: 208, on: true },

  { x1: 390, y1: 136, x2: 570, y2: 112, on: true },
  { x1: 390, y1: 136, x2: 570, y2: 160, on: true },
  { x1: 390, y1: 136, x2: 570, y2: 208, on: false },

  { x1: 390, y1: 184, x2: 570, y2: 112, on: false },
  { x1: 390, y1: 184, x2: 570, y2: 160, on: true },
  { x1: 390, y1: 184, x2: 570, y2: 208, on: false },

  { x1: 390, y1: 232, x2: 570, y2: 112, on: true },
  { x1: 390, y1: 232, x2: 570, y2: 160, on: false },
  { x1: 390, y1: 232, x2: 570, y2: 208, on: true },

  { x1: 390, y1: 280, x2: 570, y2: 112, on: false },
  { x1: 390, y1: 280, x2: 570, y2: 160, on: false },
  { x1: 390, y1: 280, x2: 570, y2: 208, on: false },
];

const NODES: Array<{ cx: number; cy: number }> = [
  { cx: 30, cy: 88 },
  { cx: 30, cy: 136 },
  { cx: 30, cy: 184 },
  { cx: 30, cy: 232 },
  { cx: 210, cy: 40 },
  { cx: 210, cy: 88 },
  { cx: 210, cy: 136 },
  { cx: 210, cy: 184 },
  { cx: 210, cy: 232 },
  { cx: 210, cy: 280 },
  { cx: 390, cy: 40 },
  { cx: 390, cy: 88 },
  { cx: 390, cy: 136 },
  { cx: 390, cy: 184 },
  { cx: 390, cy: 232 },
  { cx: 390, cy: 280 },
  { cx: 570, cy: 112 },
  { cx: 570, cy: 160 },
  { cx: 570, cy: 208 },
];

export function PrunedNetSvg() {
  return (
    <div className="w-full">
      <svg
        className="glass-panel net rounded-3xl"
        viewBox="0 0 600 320"
        role="img"
        aria-label="Illustration of a pruned neural network"
      >
        {EDGES.map((edge, idx) => (
          <line
            key={idx}
            className={edge.on ? 'on' : 'off'}
            x1={edge.x1}
            y1={edge.y1}
            x2={edge.x2}
            y2={edge.y2}
          />
        ))}
        {NODES.map((node, idx) => (
          <circle key={idx} cx={node.cx} cy={node.cy} r={9} />
        ))}
      </svg>
      <p className="mt-2 text-center text-xs text-[#4d3f1e] dark:text-[#e8dcc0]">
        Illustration of pruning: bright links are kept, faint dotted ones are cut.
      </p>
    </div>
  );
}
