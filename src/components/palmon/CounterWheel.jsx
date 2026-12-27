// The in-game "Type Counters" wheel: four elements in a ring with arrows
// showing the single counter cycle (Water > Fire > Earth > Electric > Water).
// Layout mirrors the game screen — Water top-left, Electric top-right, Fire
// bottom-left, Earth bottom-right, arrows running clockwise. The cycle is
// fixed (see ELEMENT_MATCHUPS), so the positions are hardcoded rather than
// derived.
//
// The icons themselves live in lib/data/elementIcons.js, drawn on one shared
// design box so they render at matching sizes; that file explains why.

import { DESIGN_BOX, ELEMENT_ICONS } from '../../lib/data/elementIcons.js';

// Per-node colour, as the channel triplet so fill, ring, gradient and glow can
// all be derived from one value. These mirror the ElementBadge palette —
// sky-500, amber-500, red-500, emerald-500 — with the 300 shade as the icon
// "ink", so the wheel reads as the same system as the badges below it.
// labelAbove keeps the two top labels out of the column the vertical arrows
// run through; the bottom two sit below their nodes.
const NODES = {
  water: { x: 128, y: 128, label: 'Water', labelAbove: true, rgb: '14 165 233', ink: '#7dd3fc' },
  electric: { x: 272, y: 128, label: 'Electric', labelAbove: true, rgb: '245 158 11', ink: '#fcd34d' },
  fire: { x: 128, y: 272, label: 'Fire', labelAbove: false, rgb: '239 68 68', ink: '#fca5a5' },
  earth: { x: 272, y: 272, label: 'Earth', labelAbove: false, rgb: '16 185 129', ink: '#6ee7b7' },
};

const R = 42; // node radius
const GAP = 10; // space between a node edge and an arrow

// Icons are authored in a DESIGN_BOX-unit square; this takes them to wheel
// scale. Chosen so the tallest icon stands a little under half the node's
// diameter, which leaves the ring reading as a container rather than a collar.
const ICON_SCALE = (R * 0.84) / DESIGN_BOX;

// One arrow per edge, in cycle order.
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
      viewBox="46 46 308 308"
      className="mx-auto h-auto w-full max-w-[280px]"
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

        {order.map((key) => {
          const n = NODES[key];
          return (
            <g key={key}>
              {/* Lit from the top left, so the disc reads as a surface
                  rather than a flat swatch. */}
              <radialGradient id={`node-fill-${key}`} cx="34%" cy="28%" r="78%">
                <stop offset="0%" stopColor={`rgb(${n.rgb})`} stopOpacity="0.34" />
                <stop offset="60%" stopColor={`rgb(${n.rgb})`} stopOpacity="0.15" />
                <stop offset="100%" stopColor={`rgb(${n.rgb})`} stopOpacity="0.08" />
              </radialGradient>
              {/* Halo: fades out past the ring, so each node sits on the
                  background instead of being cut out of it. */}
              <radialGradient id={`node-halo-${key}`} cx="50%" cy="50%" r="50%">
                <stop offset="70%" stopColor={`rgb(${n.rgb})`} stopOpacity="0.14" />
                <stop offset="100%" stopColor={`rgb(${n.rgb})`} stopOpacity="0" />
              </radialGradient>
              <filter
                id={`icon-glow-${key}`}
                x="-60%"
                y="-60%"
                width="220%"
                height="220%"
              >
                <feDropShadow
                  dx="0"
                  dy="0"
                  stdDeviation="2.5"
                  floodColor={n.ink}
                  floodOpacity="0.5"
                />
              </filter>
            </g>
          );
        })}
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
        const icon = ELEMENT_ICONS[key];
        return (
          <g key={key} transform={`translate(${n.x} ${n.y})`}>
            <circle r={R + 9} fill={`url(#node-halo-${key})`} />
            <circle
              r={R}
              fill={`url(#node-fill-${key})`}
              stroke={`rgb(${n.rgb} / 0.5)`}
              strokeWidth="2"
            />
            {/* A brighter sliver along the top edge of the ring. */}
            <path
              d={`M${-R * 0.72} ${-R * 0.69}A${R} ${R} 0 0 1 ${R * 0.72} ${-R * 0.69}`}
              fill="none"
              stroke={`rgb(${n.rgb} / 0.55)`}
              strokeWidth="2"
              strokeLinecap="round"
            />
            {icon && (
              <g
                fill={n.ink}
                transform={`scale(${ICON_SCALE * icon.scale})`}
                filter={`url(#icon-glow-${key})`}
              >
                <path d={icon.path} />
                {icon.highlight && (
                  <path d={icon.highlight} fill="#fff" fillOpacity="0.32" />
                )}
              </g>
            )}
            <text
              y={n.labelAbove ? -(R + 14) : R + 26}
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
