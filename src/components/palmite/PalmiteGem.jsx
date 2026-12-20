import { useId } from 'react';
import { GEM_PALETTE } from '../../lib/data/palmiteGems.js';

// A gem's cut is set by its level (1–7); its colour only tints it, exactly as
// the in-game Fuse tray draws them:
//   1 raw crystal shard · 2 kite · 3 rough nugget · 4 round brilliant ·
//   5 trillion · 6 princess square · 7 step cut (provisional — no lv7 capture).

const P = (arr) => arr.map((p) => p.map((n) => n.toFixed(2)).join(',')).join(' ');

// ---- the seven cuts, each drawn in a 40×40 box centred on (20,20) ----

function RawCrystal({ c }) {
  // One tall faceted shard with a centre ridge, plus two smaller side shards.
  const main = {
    outline: [[20, 3], [27, 13], [24, 34], [19, 37], [14, 32], [14, 13]],
    left: [[20, 3], [14, 13], [14, 32], [19, 37], [19, 10]],
    right: [[20, 3], [19, 10], [19, 37], [24, 34], [27, 13]],
  };
  const sideL = [[10, 21], [15, 25], [11, 36], [6, 30]];
  const sideR = [[31, 23], [35, 30], [29, 37], [26, 29]];
  return (
    <g>
      <polygon points={P(sideL)} fill={c.mid} stroke={c.dark} strokeWidth="0.8" strokeLinejoin="round" />
      <polygon points={P(sideR)} fill={c.mid} stroke={c.dark} strokeWidth="0.8" strokeLinejoin="round" />
      <polygon points={P([[10, 21], [12.5, 23], [8.5, 33], [6, 30]])} fill={c.light} />
      <polygon points={P([[31, 23], [33, 26], [27.5, 33], [26, 29]])} fill={c.light} />
      <polygon points={P(main.right)} fill={c.mid} />
      <polygon points={P(main.left)} fill={c.light} />
      <polygon points={P([[20, 3], [19, 10], [16, 9]])} fill={c.table} />
      <polygon
        points={P(main.outline)}
        fill="none"
        stroke={c.dark}
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </g>
  );
}

function Kite({ c }) {
  const top = [20, 4];
  const right = [31, 20];
  const bottom = [20, 36];
  const left = [9, 20];
  const ctr = [20, 20];
  const table = [[20, 11], [26, 20], [20, 29], [14, 20]];
  return (
    <g>
      <polygon points={P([top, right, ctr])} fill={c.mid} />
      <polygon points={P([top, left, ctr])} fill={c.light} />
      <polygon points={P([bottom, right, ctr])} fill={c.dark} />
      <polygon points={P([bottom, left, ctr])} fill={c.mid} />
      <polygon points={P(table)} fill={c.table} />
      <polygon
        points={P([top, right, bottom, left])}
        fill="none"
        stroke={c.dark}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <polygon points={P([top, left, ctr])} fill="#fff" opacity="0.26" />
    </g>
  );
}

function RoughCut({ c }) {
  // Tumbled, slightly irregular stone with a bright top-left facet.
  const outline = [
    [20, 5], [29, 9], [34, 19], [30, 29], [22, 34], [12, 32], [6, 23], [8, 12],
  ];
  return (
    <g>
      <polygon points={P(outline)} fill={c.mid} stroke={c.dark} strokeWidth="1" strokeLinejoin="round" />
      <polygon points={P([[20, 5], [8, 12], [6, 23], [18, 19]])} fill={c.light} />
      <polygon points={P([[20, 5], [18, 19], [29, 9]])} fill={c.table} />
      <polygon points={P([[29, 9], [18, 19], [30, 29], [34, 19]])} fill={c.dark} />
      <polygon points={P([[18, 19], [12, 32], [22, 34], [30, 29]])} fill={c.mid} />
      <polygon points={P([[20, 5], [15, 9], [12, 14]])} fill="#fff" opacity="0.35" />
    </g>
  );
}

function RoundBrilliant({ c, R = 15 }) {
  const cx = 20;
  const cy = 20;
  const outer = [];
  const table = [];
  for (let i = 0; i < 8; i += 1) {
    const a = ((-90 + i * 45) * Math.PI) / 180;
    outer.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
    table.push([cx + 0.46 * R * Math.cos(a), cy + 0.46 * R * Math.sin(a)]);
  }
  const crown = [];
  for (let i = 0; i < 8; i += 1) {
    const j = (i + 1) % 8;
    crown.push({
      points: P([table[i], table[j], outer[j], outer[i]]),
      fill: i % 2 === 0 ? c.light : c.mid,
    });
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={R} fill={c.mid} />
      {crown.map((f, i) => (
        <polygon key={i} points={f.points} fill={f.fill} />
      ))}
      <polygon points={P(table)} fill={c.table} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={c.dark} strokeWidth="1.1" />
      <polygon points={P([outer[7], outer[0], table[0], table[7]])} fill="#fff" opacity="0.5" />
      <circle cx={cx - 4} cy={cy - 5} r="2" fill="#fff" opacity="0.85" />
    </g>
  );
}

function Trillion({ c }) {
  const top = [20, 5];
  const bl = [6, 33];
  const br = [34, 33];
  const ctr = [20, 23];
  const table = [[20, 12], [28, 29], [12, 29]];
  return (
    <g>
      <polygon points={P([top, br, ctr])} fill={c.mid} />
      <polygon points={P([top, bl, ctr])} fill={c.light} />
      <polygon points={P([bl, br, ctr])} fill={c.dark} />
      <polygon points={P(table)} fill={c.table} />
      <polygon
        points={P([top, br, bl])}
        fill="none"
        stroke={c.dark}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <polygon points={P([top, bl, ctr])} fill="#fff" opacity="0.26" />
    </g>
  );
}

function Princess({ c }) {
  const o = [[7, 7], [33, 7], [33, 33], [7, 33]];
  const t = [[14, 14], [26, 14], [26, 26], [14, 26]];
  return (
    <g>
      <polygon points={P([o[0], o[1], t[1], t[0]])} fill={c.light} />
      <polygon points={P([o[1], o[2], t[2], t[1]])} fill={c.mid} />
      <polygon points={P([o[2], o[3], t[3], t[2]])} fill={c.dark} />
      <polygon points={P([o[3], o[0], t[0], t[3]])} fill={c.mid} />
      <polygon points={P(t)} fill={c.table} />
      <polygon
        points={P(o)}
        fill="none"
        stroke={c.dark}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <polygon points={P([o[0], t[0], t[1], o[1]])} fill="#fff" opacity="0.4" />
      <line x1="7" y1="7" x2="14" y2="14" stroke={c.dark} strokeWidth="0.7" opacity="0.6" />
      <line x1="33" y1="7" x2="26" y2="14" stroke={c.dark} strokeWidth="0.7" opacity="0.6" />
    </g>
  );
}

function StepCut({ c, R = 15 }) {
  // Provisional lv7: a flat-top hexagonal step cut with two concentric steps.
  const cx = 20;
  const cy = 20;
  const hex = (r) => {
    const pts = [];
    for (let i = 0; i < 6; i += 1) {
      const a = ((-60 + i * 60) * Math.PI) / 180;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return pts;
  };
  const o = hex(R);
  const m = hex(R * 0.68);
  const t = hex(R * 0.36);
  const ringFacets = (a, b) =>
    a.map((_, i) => {
      const j = (i + 1) % a.length;
      return P([a[i], a[j], b[j], b[i]]);
    });
  return (
    <g>
      <polygon points={P(o)} fill={c.mid} />
      {ringFacets(o, m).map((pts, i) => (
        <polygon key={`r1-${i}`} points={pts} fill={i % 2 === 0 ? c.light : c.mid} />
      ))}
      {ringFacets(m, t).map((pts, i) => (
        <polygon key={`r2-${i}`} points={pts} fill={i % 2 === 0 ? c.mid : c.dark} />
      ))}
      <polygon points={P(t)} fill={c.table} />
      <polygon points={P(o)} fill="none" stroke={c.dark} strokeWidth="1.1" strokeLinejoin="round" />
      <polygon points={P([o[4], o[5], m[5], m[4]])} fill="#fff" opacity="0.4" />
      <circle cx={cx - 3} cy={cy - 4} r="1.6" fill="#fff" opacity="0.85" />
    </g>
  );
}

const CUTS = {
  1: RawCrystal,
  2: Kite,
  3: RoughCut,
  4: RoundBrilliant,
  5: Trillion,
  6: Princess,
  7: StepCut,
};

// A single Palmite gem: its cut is set by `level` (1–7), its tint by `colour`
// (red / blue / green / amber / purple). Renders a self-contained SVG.
export default function PalmiteGem({
  level = 1,
  colour = 'blue',
  size = 40,
  glow = true,
  className,
  title,
}) {
  const uid = useId().replace(/:/g, '');
  const c = GEM_PALETTE[colour] ?? GEM_PALETTE.blue;
  const Cut = CUTS[level] ?? CUTS[1];
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={title ?? `Level ${level} ${colour} Palmite`}
    >
      {glow && (
        <defs>
          <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>
      )}
      {glow && (
        <circle cx="20" cy="20" r="15" fill={c.glow} opacity="0.45" filter={`url(#${uid}-glow)`} />
      )}
      <Cut c={c} />
    </svg>
  );
}
