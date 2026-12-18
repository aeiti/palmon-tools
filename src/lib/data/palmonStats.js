// Sample in-game stats for the SP forms, read off a single Lv-350 capture
// (owner, 2026-12-17). These are ONE instance reading, not species truth:
// stats scale with level and star tier, so treat them as an illustrative
// sample, not a canonical value. Keyed by species key; ATK / DEF / HP.
//
// Deliberately kept here (display-only) rather than in palmon-data, whose
// species schema records no stats for exactly this reason.

export const PALMON_SAMPLE_STATS = {
  cinderroar: { level: 350, attack: 140048, defense: 21526, hp: 27065801 },
  verdantor: { level: 350, attack: 140050, defense: 21494, hp: 27065855 },
  thunderbulk: { level: 350, attack: 162462, defense: 18513, hp: 23332727 },
  abyssalfin: { level: 350, attack: 162427, defense: 18562, hp: 23331977 },
  'crimsonblaze-wyrm': { level: 350, attack: 162508, defense: 18504, hp: 23333712 },
  'phantasmal-wyrm': { level: 350, attack: 162460, defense: 18575, hp: 23332680 },
  'thunderzenith-wyrm': { level: 350, attack: 162419, defense: 18554, hp: 23331790 },
  'tidewave-wyrm': { level: 350, attack: 140014, defense: 21491, hp: 27064822 },
};
