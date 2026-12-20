// The in-game "Type Counters" wheel: four elements in a ring with arrows
// showing the single counter cycle (Water > Fire > Earth > Electric > Water).
// Layout mirrors the game screen — Water top-left, Electric top-right, Fire
// bottom-left, Earth bottom-right, arrows running clockwise. The cycle is
// fixed (see ELEMENT_MATCHUPS), so the positions are hardcoded rather than
// derived; the per-node color/icon come from the maps below.

// Centers on a 400x400 viewBox, one element per corner of an inset square.
// Colors mirror the ElementBadge palette: translucent element fill, element
// ring, and the 300-shade "ink" for the icon so the wheel reads as the same
// system as the badges below it.
// labelAbove keeps the two top labels out of the column the vertical arrows
// run through; the bottom two sit below their nodes.
const NODES = {
  water: { x: 128, y: 128, label: 'Water', labelAbove: true, fill: 'rgb(14 165 233 / 0.15)', ring: 'rgb(14 165 233 / 0.5)', ink: '#7dd3fc' },
  electric: { x: 272, y: 128, label: 'Electric', labelAbove: true, fill: 'rgb(245 158 11 / 0.15)', ring: 'rgb(245 158 11 / 0.5)', ink: '#fcd34d' },
  fire: { x: 128, y: 272, label: 'Fire', labelAbove: false, fill: 'rgb(239 68 68 / 0.15)', ring: 'rgb(239 68 68 / 0.5)', ink: '#fca5a5' },
  earth: { x: 272, y: 272, label: 'Earth', labelAbove: false, fill: 'rgb(16 185 129 / 0.15)', ring: 'rgb(16 185 129 / 0.5)', ink: '#6ee7b7' },
};

const R = 42; // node radius
const GAP = 10; // space between a node edge and an arrow

// Element icons, drawn white and centered on (0,0) so each can be translated
// onto its node. Kept simple — recognizable at wheel scale, not literal game
// art.
const ICONS = {
  water: <path d="M0 -20 C 11 -3 16 5 16 12 A 16 16 0 1 1 -16 12 C -16 5 -11 -3 0 -20 Z" fill="currentColor" />,
  fire: (
    <path
      d="M1 -20 C 4 -10 12 -8 12 2 C 12 12 4 18 -1 18 C -9 18 -13 11 -13 4 C -13 -1 -10 -4 -7 -7 C -6 -3 -4 -1 -2 -2 C -4 -8 -2 -14 1 -20 Z"
      fill="currentColor"
    />
  ),
  earth: <path d="M0 -17 L 18 15 L -18 15 Z" fill="currentColor" />,
  electric: <path d="M3 -20 L -12 4 L -1 4 L -4 20 L 13 -5 L 1 -5 Z" fill="currentColor" />,
};

// One arrow per edge, in cycle order. dir picks which node coordinate stays
// fixed and which end carries the arrowhead.
const ARROWS = [
  { from: 'water', to: 'fire' }, // left edge, down
  { from: 'fire', to: 'earth' }, // bottom edge, right
  { from: 'earth', to: 'electric' }, // right edge, up
  { from: 'electric', to: 'water' }, // top edge, left
];

function arrowLine(from, to) {
  const a = NODES[from];
  const b = NODES[to];
  if (a.x === b.x) {
    // vertical edge
    const down = b.y > a.y;
    return {
      x1: a.x,
      y1: a.y + (down ? R + GAP : -(R + GAP)),
      x2: b.x,
      y2: b.y + (down ? -(R + GAP) : R + GAP),
    };
  }
  // horizontal edge
  const right = b.x > a.x;
  return {
    x1: a.x + (right ? R + GAP : -(R + GAP)),
    y1: a.y,
    x2: b.x + (right ? -(R + GAP) : R + GAP),
    y2: b.y,
  };
}

export default function CounterWheel() {
  const order = ['water', 'fire', 'earth', 'electric'];
  const srText = order
    .map((k, i) => `${NODES[k].label} beats ${NODES[order[(i + 1) % 4]].label}`)
    .join('; ');

  return (
    <svg
      viewBox="52 52 296 296"
      className="mx-auto h-auto w-full max-w-[260px]"
      role="img"
      aria-label={`Element counter cycle: ${srText}.`}
    >
      <defs>
        <marker
          id="counter-arrowhead"
          markerWidth="7"
          markerHeight="7"
          refX="5.2"
          refY="3"
          orient="auto"
        >
          <path d="M0 0 L 6 3 L 0 6 Z" fill="#fb923c" />
        </marker>
      </defs>

      {ARROWS.map(({ from, to }) => {
        const { x1, y1, x2, y2 } = arrowLine(from, to);
        return (
          <line
            key={`${from}-${to}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#fb923c"
            strokeWidth="6"
            strokeLinecap="round"
            markerEnd="url(#counter-arrowhead)"
          />
        );
      })}

      {order.map((key) => {
        const n = NODES[key];
        return (
          <g key={key} transform={`translate(${n.x} ${n.y})`}>
            <circle r={R} fill={n.fill} stroke={n.ring} strokeWidth="2" />
            <g style={{ color: n.ink }}>{ICONS[key]}</g>
            <text
              y={n.labelAbove ? -(R + 12) : R + 24}
              textAnchor="middle"
              className="fill-fg text-[15px] font-semibold"
            >
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
