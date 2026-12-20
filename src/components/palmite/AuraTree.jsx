import { AURA_LAYOUTS } from './auraLayouts.js';

// Per-colour gem palettes: [light, base, dark, edge]. Tuned to read as faceted
// gems rather than flat dots — light top-left face, saturated body, dark base.
const GEM = {
  red: ['#ff9c7e', '#ef4a2f', '#9c1c0f', '#ffd8cb'],
  blue: ['#9ad4ff', '#3b9af0', '#124f97', '#d6edff'],
  green: ['#8df08f', '#37c23c', '#12691a', '#d0f7d1'],
  amber: ['#ffd481', '#f5a623', '#9c6204', '#ffe9bf'],
  purple: ['#f0b4f6', '#c94fd4', '#722480', '#f7d8fa'],
};

// Cut per colour: red/blue/green are cushion (rounded) gems; purple/amber are
// kite (pointed) gems — matching how the game draws them.
const CUT = {
  red: 'cushion',
  blue: 'cushion',
  green: 'cushion',
  amber: 'kite',
  purple: 'kite',
};

// A faint element glyph + accent colour behind each tree.
const ELEMENT = {
  water: { tint: '#3b9af0', wash: '#0e2742' },
  fire: { tint: '#ef5a3a', wash: '#3a140c' },
  earth: { tint: '#d1934a', wash: '#2e1d0b' },
  electric: { tint: '#f5c23a', wash: '#2e2408' },
};

// An SVG schematic of one Aura's slot tree: a faint element silhouette, the
// branch connector lines, the 24 colour-locked faceted gems, the three
// linked-skill nodes and the closed central-skill emblem. Purely presentational.
export default function AuraTree({ auraKey, className }) {
  const layout = AURA_LAYOUTS[auraKey];
  if (!layout) return null;
  const el = ELEMENT[auraKey] ?? { tint: '#8aa0b4', wash: '#1a2230' };
  const { tint } = el;
  const { links, central } = layout.skills;
  const uid = `aura-${auraKey}`;

  return (
    <svg
      viewBox={layout.viewBox}
      className={className}
      role="img"
      aria-label={`${auraKey} Aura slot layout: 24 colour-locked gem slots along branches feeding three linked skills and a closed central skill emblem`}
    >
      <defs>
        {Object.entries(GEM).map(([key, [light, base, dark]]) => (
          <linearGradient
            key={key}
            id={`${uid}-${key}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor={light} />
            <stop offset="45%" stopColor={base} />
            <stop offset="100%" stopColor={dark} />
          </linearGradient>
        ))}
        <radialGradient id={`${uid}-emblem`} cx="50%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#1b2531" />
          <stop offset="100%" stopColor="#070b10" />
        </radialGradient>
        <linearGradient id={`${uid}-ring`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe9b0" />
          <stop offset="100%" stopColor={tint} />
        </linearGradient>
      </defs>

      {/* faint element silhouette */}
      <g opacity="0.5">
        {layout.rings?.map((r, i) => (
          <circle
            key={`ring-${i}`}
            cx={r[0]}
            cy={r[1]}
            r={r[2]}
            fill="none"
            stroke={tint}
            strokeOpacity="0.18"
            strokeWidth="2"
          />
        ))}
        <path
          d={layout.silhouette}
          fill={tint}
          fillOpacity="0.07"
          stroke={tint}
          strokeOpacity="0.22"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          fillRule="evenodd"
        />
      </g>

      {/* branch connector lines, behind the gems */}
      {layout.connectors.map((pts, i) => (
        <polyline
          key={`conn-${i}`}
          points={pts.map((p) => p.join(',')).join(' ')}
          fill="none"
          stroke={tint}
          strokeOpacity="0.4"
          strokeWidth="2.25"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ))}

      {/* 24 colour-locked faceted gems */}
      {layout.slots.map(([x, y, colour], i) => (
        <Gem key={`slot-${i}`} x={x} y={y} colour={colour} uid={uid} />
      ))}

      {/* three linked-skill nodes */}
      {links.map(([x, y], i) => (
        <g key={`link-${i}`}>
          <circle cx={x} cy={y} r="15" fill="#0b0f14" />
          <circle
            cx={x}
            cy={y}
            r="15"
            fill="none"
            stroke={`url(#${uid}-ring)`}
            strokeWidth="2.5"
          />
          <text
            x={x}
            y={y + 5}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#ffe9b0"
          >
            {i + 1}
          </text>
        </g>
      ))}

      {/* closed central-skill emblem: flat-top hexagon */}
      <HexEmblem cx={central[0]} cy={central[1]} r="26" uid={uid} />
    </svg>
  );
}

// One faceted gem. Cushion = rounded body with a bright top face and facet
// seams; kite = pointed four-sided stone. Both get a rim and a highlight.
function Gem({ x, y, colour, uid }) {
  const pal = GEM[colour] ?? GEM.blue;
  const edge = pal[3];
  const fill = `url(#${uid}-${colour})`;
  const cut = CUT[colour] ?? 'cushion';

  if (cut === 'kite') {
    const w = 10;
    const h = 13;
    const top = `${x},${y - h}`;
    const right = `${x + w},${y - 1}`;
    const bottom = `${x},${y + h}`;
    const left = `${x - w},${y - 1}`;
    return (
      <g>
        <polygon
          points={`${top} ${right} ${bottom} ${left}`}
          fill={fill}
          stroke={pal[2]}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* facet seams */}
        <polyline
          points={`${left} ${x},${y - 1} ${right}`}
          fill="none"
          stroke={edge}
          strokeOpacity="0.5"
          strokeWidth="0.9"
        />
        <line
          x1={x}
          y1={y - h}
          x2={x}
          y2={y + h}
          stroke={edge}
          strokeOpacity="0.5"
          strokeWidth="0.9"
        />
        {/* top-left highlight */}
        <polygon
          points={`${top} ${x},${y - 1} ${left}`}
          fill="#ffffff"
          fillOpacity="0.28"
        />
      </g>
    );
  }

  const r = 11;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={pal[2]} strokeWidth="1.4" />
      {/* facet seams: an inscribed diamond */}
      <polygon
        points={`${x},${y - r + 2} ${x + r - 2},${y} ${x},${y + r - 2} ${x - r + 2},${y}`}
        fill="none"
        stroke={edge}
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      {/* bright top face */}
      <path
        d={`M${x - r + 3},${y - 2} A${r - 1},${r - 1} 0 0 1 ${x + r - 3},${y - 2} L${x},${y} Z`}
        fill="#ffffff"
        fillOpacity="0.26"
      />
      <circle cx={x - 3} cy={y - 4} r="2.1" fill="#ffffff" fillOpacity="0.7" />
    </g>
  );
}

// A closed flat-top hexagon emblem (matches Earth/Electric in-game), with a
// gold rim and a star. Flat top and bottom edges, points at left and right.
function HexEmblem({ cx, cy, r, uid }) {
  const rn = Number(r);
  const w = rn * 0.92;
  const h = rn;
  const pts = [
    [cx - w / 2, cy - h],
    [cx + w / 2, cy - h],
    [cx + w, cy],
    [cx + w / 2, cy + h],
    [cx - w / 2, cy + h],
    [cx - w, cy],
  ]
    .map((p) => p.map((n) => n.toFixed(1)).join(','))
    .join(' ');
  return (
    <g>
      <polygon
        points={pts}
        fill={`url(#${uid}-emblem)`}
        stroke={`url(#${uid}-ring)`}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text
        x={cx}
        y={cy + 7}
        textAnchor="middle"
        fontSize="20"
        fontWeight="800"
        fill="#ffe9b0"
      >
        ★
      </text>
    </g>
  );
}
