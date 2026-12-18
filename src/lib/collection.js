// Per-profile "collected" set: which catalog species the player has obtained.
// Stored as an array of species keys (JSON-friendly); the UI treats it as a
// set. This is independent of the roster — ticking a species here is a quick
// catch-'em-all checklist, not a full roster entry.

import { PALMON_SPECIES_BY_KEY } from './data/palmon.js';

export function emptyCollected() {
  return [];
}

// Load-time normalize: keep only keys that name a real species, dedupe, and
// drop anything non-string. Order is preserved for the first occurrence.
export function normalizeCollected(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  for (const key of list) {
    if (typeof key !== 'string') continue;
    if (!PALMON_SPECIES_BY_KEY[key]) continue;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(key);
  }
  return out;
}

export function isCollected(list, speciesKey) {
  return Array.isArray(list) && list.includes(speciesKey);
}

// Toggle a species key in the collected list. Unknown keys are ignored so a
// stale UI reference can't poison the set. Returns a new array.
export function toggleCollected(list, speciesKey) {
  if (!PALMON_SPECIES_BY_KEY[speciesKey]) return Array.isArray(list) ? list : [];
  const current = Array.isArray(list) ? list : [];
  return current.includes(speciesKey)
    ? current.filter((k) => k !== speciesKey)
    : [...current, speciesKey];
}
