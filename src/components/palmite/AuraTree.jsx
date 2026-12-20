import { AURA_LAYOUTS } from './auraLayouts.js';

// Per-colour facet shades: table (top), light + mid (alternating crown facets),
// dark (deepest facet / rim shadow), rim (bright girdle), glow (outer bloom).
const GEM = {
  red: {
    table: '#ffd8cc', light: '#ff8363', mid: '#ef4a2f',
    dark: '#a81f12', rim: '#ffb5a1', glow: '#ff5436',
  },
  blue: {
    table: '#d4ecff', light: '#6cc1ff', mid: '#3b9af0',
    dark: '#14538f', rim: '#a9d8ff', glow: '#3b9af0',
  },
  green: {
    table: '#d6f7d1', light: '#6fe06f', mid: '#37c23c',
    dark: '#14691a', rim: '#b6f0b0', glow: '#37c23c',
  },
  amber: {
    table: '#ffe9bd', light: '#ffc552', mid: '#f5a623',
    dark: '#9c6204', rim: '#ffd98a', glow: '#f7b733',
  },
  purple: {
    table: '#f6d0f8', light: '#e488ec', mid: '#c94fd4',
    dark: '#7a2585', rim: '#efb4f3', glow: '#d85ee0',
  },
};

// red/blue/green are cushion (round brilliant) gems; purple/amber are kite
// (marquise) gems — matching how the game draws them.
const CUT = {
  red: 'cushion', blue: 'cushion', green: 'cushion',
  amber: 'kite', purple: 'kite',
};

const ELEMENT = {
  water: { tint: '#3b9af0' },
  fire: { tint: '#ef5a3a' },
  earth: { tint: '#d1934a' },
  electric: { tint: '#f5c23a' },
};

const R = 12; // cushion radius
const KW = 10; // kite half-width
const KH = 15; // kite half-height

// An SVG schematic of one Aura's slot tree: a faint element silhouette, branch
// connector lines, the 24 faceted gems, three linked-skill nodes and the closed
// central-skill emblem.
export default function AuraTree({ auraKey, className }) {
  const layout = AURA_LAYOUTS[auraKey];
  if (!layout) return null;
  const el = ELEMENT[auraKey] ?? { tint: '#8aa0b4' };
  const { tint } = el;
  const { links, central } = layout.skills;
  const uid = `aura-${auraKey}`;

  return (
    <svg
      viewBox={layout.viewBox}
      className={className}
      role="img"
      aria-label={`${auraKey} Aura slot layout: 24 colour-locked gem slots along branches feeding three linked effects and a closed central effect emblem`}
    >
      <defs>
        <filter id={`${uid}-glow`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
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
      <g opacity="0.55">
        {layout.rings?.map((r, i) => (
          <circle
            key={`ring-${i}`}
            cx={r[0]}
            cy={r[1]}
            r={r[2]}
            fill="none"
            stroke={tint}
            strokeOpacity="0.16"
            strokeWidth="2"
          />
        ))}
        {layout.silhouette && (
          <path
            d={layout.silhouette}
            fill={tint}
            fillOpacity="0.07"
            stroke={tint}
            strokeOpacity="0.2"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            fillRule="evenodd"
          />
        )}
        {layout.glyphs?.map((d, i) => (
          <path
            key={`glyph-${i}`}
            d={d}
            fill="none"
            stroke={tint}
            strokeOpacity="0.22"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* branch connector lines, behind the gems */}
      {layout.connectors.map((pts, i) => (
        <polyline
          key={`conn-${i}`}
          points={pts.map((p) => p.join(',')).join(' ')}
          fill="none"
          stroke={tint}
          strokeOpacity="0.38"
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

      {/* closed central-skill emblem */}
      <HexEmblem cx={central[0]} cy={central[1]} r="26" uid={uid} />
    </svg>
  );
}

const pts = (arr) => arr.map((p) => p.map((n) => n.toFixed(2)).join(',')).join(' ');

function Gem({ x, y, colour, uid }) {
  const c = GEM[colour] ?? GEM.blue;
  const cut = CUT[colour] ?? 'cushion';
  return cut === 'kite' ? (
    <KiteGem x={x} y={y} c={c} uid={uid} />
  ) : (
    <CushionGem x={x} y={y} c={c} uid={uid} />
  );
}

// Round-brilliant cushion: octagonal girdle, 8 crown facets alternating two
// shades, an octagonal table on top, a specular streak, and an outer glow.
function CushionGem({ x, y, c, uid }) {
  const outer = [];
  const table = [];
  for (let i = 0; i < 8; i += 1) {
    const a = ((-90 + i * 45) * Math.PI) / 180;
    outer.push([x + R * Math.cos(a), y + R * Math.sin(a)]);
    table.push([x + 0.46 * R * Math.cos(a), y + 0.46 * R * Math.sin(a)]);
  }
  const crown = [];
  for (let i = 0; i < 8; i += 1) {
    const j = (i + 1) % 8;
    crown.push({
      points: pts([table[i], table[j], outer[j], outer[i]]),
      fill: i % 2 === 0 ? c.light : c.mid,
    });
  }
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={R + 1.5}
        fill={c.glow}
        opacity="0.5"
        filter={`url(#${uid}-glow)`}
      />
      {crown.map((f, i) => (
        <polygon key={i} points={f.points} fill={f.fill} />
      ))}
      <polygon points={pts(table)} fill={c.table} />
      {/* girdle rim */}
      <polygon
        points={pts(outer)}
        fill="none"
        stroke={c.dark}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* specular streak over the top-left crown */}
      <polygon
        points={pts([outer[7], outer[0], table[0], table[7]])}
        fill="#ffffff"
        opacity="0.5"
      />
      <circle cx={x - 3} cy={y - 4} r="1.8" fill="#ffffff" opacity="0.85" />
    </g>
  );
}

// Marquise (kite) gem: a pointed four-sided stone split into four facets around
// a small table, with a highlight and an outer glow.
function KiteGem({ x, y, c, uid }) {
  const top = [x, y - KH];
  const right = [x + KW, y];
  const bottom = [x, y + KH];
  const left = [x - KW, y];
  const ctr = [x, y];
  const table = [
    [x, y - KH * 0.4],
    [x + KW * 0.4, y],
    [x, y + KH * 0.4],
    [x - KW * 0.4, y],
  ];
  return (
    <g>
      <ellipse
        cx={x}
        cy={y}
        rx={KW + 1.5}
        ry={KH + 1.5}
        fill={c.glow}
        opacity="0.45"
        filter={`url(#${uid}-glow)`}
      />
      <polygon points={pts([top, right, ctr])} fill={c.mid} />
      <polygon points={pts([top, left, ctr])} fill={c.light} />
      <polygon points={pts([bottom, right, ctr])} fill={c.dark} />
      <polygon points={pts([bottom, left, ctr])} fill={c.mid} />
      <polygon points={pts(table)} fill={c.table} />
      <polygon
        points={pts([top, right, bottom, left])}
        fill="none"
        stroke={c.dark}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* highlight on the upper-left facet */}
      <polygon points={pts([top, left, ctr])} fill="#ffffff" opacity="0.28" />
    </g>
  );
}

// A closed flat-top hexagon emblem (matches Earth/Electric in-game), gold rim.
function HexEmblem({ cx, cy, r, uid }) {
  const rn = Number(r);
  const w = rn * 0.92;
  const h = rn;
  const points = [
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
        points={points}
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
