// Palmite gem visuals: per-colour facet shades and the per-level cut names.
// A gem's shape depends only on its level (1–7); its colour only tints it, as
// the in-game Fuse tray shows. Consumed by components/palmite/PalmiteGem.jsx.

// table (top), light + mid (alternating crown facets), dark (deepest facet /
// rim shadow), rim (bright girdle), glow (outer bloom).
export const GEM_PALETTE = {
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

// Level → cut name.
export const GEM_CUT_LABELS = {
  1: 'Raw crystal',
  2: 'Kite',
  3: 'Rough cut',
  4: 'Round brilliant',
  5: 'Trillion',
  6: 'Princess',
  7: 'Octagon brilliant',
};

// Octagonal brilliant (level 7): a radiant eight-point star cut, as the game
// draws a maxed Palmite. Pure geometry so PalmiteGem and the AuraTree render the
// identical shape. Returns the outer girdle + table octagons and the alternating
// crown facets, each tagged with a palette shade key (light / mid / dark).
export function octagonBrilliant(cx, cy, R) {
  const outer = [];
  const table = [];
  for (let i = 0; i < 8; i += 1) {
    const a = ((-90 + i * 45) * Math.PI) / 180;
    outer.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
    table.push([cx + 0.4 * R * Math.cos(a), cy + 0.4 * R * Math.sin(a)]);
  }
  const facets = [];
  for (let i = 0; i < 8; i += 1) {
    const j = (i + 1) % 8;
    // Each sector splits into a bezel wedge and a star wedge; alternating the
    // shades around the stone gives the pinwheel sparkle.
    facets.push({ pts: [outer[i], outer[j], table[i]], shade: i % 2 === 0 ? 'light' : 'mid' });
    facets.push({ pts: [outer[j], table[j], table[i]], shade: i % 2 === 0 ? 'mid' : 'dark' });
  }
  return { outer, table, facets };
}
