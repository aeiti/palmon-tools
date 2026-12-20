import { AURA_LAYOUTS } from './auraLayouts.js';
import { COLOUR_BY_KEY } from '../../lib/data/palmiteAuras.js';

// A faint element tint behind each tree, keyed by element.
const ELEMENT_TINT = {
  water: '#3b9af0',
  fire: '#ef5a3a',
  earth: '#c98a3a',
  electric: '#f5c23a',
};

// An SVG schematic of one Aura's slot tree: the element silhouette, the 24
// colour-locked slots, the three linked-skill nodes and the central skill
// hexagon. Purely presentational — slot positions are a faithful-ish
// transcription of the in-game layout, not interactive sockets.
export default function AuraTree({ auraKey, className }) {
  const layout = AURA_LAYOUTS[auraKey];
  if (!layout) return null;
  const tint = ELEMENT_TINT[auraKey] ?? '#8aa0b4';
  const { links, central } = layout.skills;

  return (
    <svg
      viewBox={layout.viewBox}
      className={className}
      role="img"
      aria-label={`${auraKey} Aura slot layout: 24 colour-locked slots feeding three linked skills and a central skill`}
    >
      {/* faint element silhouette */}
      <path
        d={layout.silhouette}
        fill={tint}
        fillOpacity="0.08"
        stroke={tint}
        strokeOpacity="0.28"
        strokeWidth="2"
        strokeLinejoin="round"
        fillRule="evenodd"
      />

      {/* connector lines: each linked node up toward the slot field, and down
          to the central hexagon */}
      {links.map(([lx, ly], i) => (
        <line
          key={`link-line-${i}`}
          x1={lx}
          y1={ly}
          x2={central[0]}
          y2={central[1]}
          stroke={tint}
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      ))}

      {/* 24 colour-locked slots */}
      {layout.slots.map(([x, y, colour], i) => {
        const meta = COLOUR_BY_KEY[colour];
        const fill = meta?.hex ?? '#888';
        return (
          <g key={`slot-${i}`}>
            <circle cx={x} cy={y} r="11" fill={fill} fillOpacity="0.9" />
            <circle
              cx={x}
              cy={y}
              r="11"
              fill="none"
              stroke="#0b0f14"
              strokeOpacity="0.45"
              strokeWidth="2"
            />
            <circle cx={x - 3} cy={y - 3} r="3" fill="#fff" fillOpacity="0.4" />
          </g>
        );
      })}

      {/* three linked-skill nodes */}
      {links.map(([x, y], i) => (
        <g key={`link-${i}`}>
          <circle
            cx={x}
            cy={y}
            r="15"
            fill="#0b0f14"
            stroke={tint}
            strokeWidth="2.5"
          />
          <text
            x={x}
            y={y + 5}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill={tint}
          >
            {i + 1}
          </text>
        </g>
      ))}

      {/* central skill hexagon */}
      <Hex cx={central[0]} cy={central[1]} r="22" tint={tint} />
      <text
        x={central[0]}
        y={central[1] + 6}
        textAnchor="middle"
        fontSize="16"
        fontWeight="800"
        fill={tint}
      >
        ★
      </text>
    </svg>
  );
}

function Hex({ cx, cy, r, tint }) {
  const pts = [];
  for (let i = 0; i < 6; i += 1) {
    const a = (Math.PI / 180) * (60 * i - 90);
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return (
    <polygon
      points={pts.join(' ')}
      fill="#0b0f14"
      stroke={tint}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  );
}
