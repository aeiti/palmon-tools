// Element counter cycle and the squad bonuses that follow from it.
// Mirrored from palmon-data (data/elements.json, status: confirmed — read
// from the in-game Type Counters screen). The element key/label list lives
// in palmon.js (ELEMENTS); this file holds the matchup + bonus data only.
//
// One cycle, four elements: each counters exactly one other and is countered
// by exactly one. No neutral pairing, no double-counter.
//   Water > Fire > Earth > Electric > Water

// Keyed by element key (matches ELEMENTS in palmon.js). `counters` is the
// element this one beats; `counteredBy` is the one that beats it.
export const ELEMENT_MATCHUPS = {
  water: { counters: 'fire', counteredBy: 'electric' },
  fire: { counters: 'earth', counteredBy: 'water' },
  earth: { counters: 'electric', counteredBy: 'fire' },
  electric: { counters: 'water', counteredBy: 'earth' },
};

// The countering side deals +10% and takes -10% when it has the advantage.
export const COUNTER_BONUS = {
  damageDealtPct: 10,
  damageTakenPct: -10,
};

// Deploying n Palmon of one element in a squad of seven adds this percentage
// to all three stats (Attack, Defense, HP). Counts of 1–2 give no bonus, so
// the table starts at 3 — the reason to build mono-element over balanced.
export const SAME_ELEMENT_BONUS = {
  stats: ['Attack', 'Defense', 'HP'],
  byCount: {
    3: 5,
    4: 10,
    5: 20,
    6: 25,
    7: 30,
  },
};
