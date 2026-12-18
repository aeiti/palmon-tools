// Single source of truth for rarity tier colors. Every badge or label
// representing SP / UR / SSR / SR / R / N should resolve its classes through
// the helpers here so the palette stays consistent across the app.
//
// Tier keys are always uppercase: 'SP', 'UR', 'SSR', 'SR', 'R', 'N'.

export const RARITY_TIERS = ['SP', 'UR', 'SSR', 'SR', 'R', 'N'];

export const RARITY_BADGE_CLASS = {
  SP: 'bg-rose-500/15 text-rose-300 ring-rose-500/30',
  UR: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  SSR: 'bg-purple-500/15 text-purple-300 ring-purple-500/30',
  SR: 'bg-sky-500/15 text-sky-300 ring-sky-500/30',
  R: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  N: 'bg-muted/15 text-fg/80 ring-muted/30',
};

export const RARITY_TEXT_CLASS = {
  SP: 'text-rose-300',
  UR: 'text-amber-300',
  SSR: 'text-purple-300',
  SR: 'text-sky-300',
  R: 'text-emerald-300',
  N: 'text-fg/80',
};

const FALLBACK_BADGE = 'bg-line text-fg/80 ring-muted/30';
const FALLBACK_TEXT = 'text-fg/80';

export function rarityBadgeClass(tier) {
  return RARITY_BADGE_CLASS[tier] || FALLBACK_BADGE;
}

export function rarityTextClass(tier) {
  return RARITY_TEXT_CLASS[tier] || FALLBACK_TEXT;
}
