// Pure profile-state helpers extracted from useProfiles so they can be unit
// tested without a React renderer. These cover number parsing of the editable
// profile detail fields, camp-level derivation, and orphaned building ref
// cleanup. Stateful CRUD and persistence stay in the hook.

import { parseCompact } from './format.js';
import { MAX_BUILDING_LEVEL } from './data/buildings.js';

// Parse an editable profile detail field (server, level, vip, power, kills)
// into a non-negative integer, or null for "not set". Strips the leading "#"
// some users type for server numbers, then delegates to parseCompact so
// K / M / B suffixes ("1.5M", "400k") work the same way they do in the
// inventory inputs. Empty string means "not set" — distinct from 0 — so we
// short-circuit before parseCompact, which treats "" as 0.
export function parseNonNegativeInt(value) {
  if (value === null || value === undefined) return null;
  const cleaned = String(value).replace(/#/g, '').trim();
  if (cleaned === '') return null;
  const parsed = parseCompact(cleaned);
  if (parsed === null || parsed < 0) return null;
  return Math.floor(parsed);
}

// Clamp a raw camp level to [0, MAX_BUILDING_LEVEL]. Non-finite or <= 0
// becomes 0 ("not set").
export function clampCampLevel(n) {
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.min(MAX_BUILDING_LEVEL, Math.floor(n));
}

// Write a camp level onto both the profile.level field and the first camp
// building instance, keeping the two in step. Level 0 is stored as null on
// the profile field but 0 on the building instance.
export function applyCampLevel(profile, level) {
  const lvl = clampCampLevel(level);
  return {
    ...profile,
    level: lvl === 0 ? null : lvl,
    buildings: {
      ...profile.buildings,
      camp: profile.buildings.camp.map((inst, i) =>
        i === 0 ? { ...inst, level: lvl } : inst,
      ),
    },
  };
}

// Reconcile a profile whose profile.level and camp-building level may disagree
// (e.g. loaded from storage written by an older version): take the higher of
// the two and write it to both.
export function syncProfileCampLevel(profile) {
  const profLvl = profile.level ?? 0;
  const campLvl = profile.buildings?.camp?.[0]?.level ?? 0;
  return applyCampLevel(profile, Math.max(profLvl, campLvl));
}

// Clear any building-instance palmon assignment that points at a palmon id no
// longer in the roster, so a deleted palmon doesn't leave a dangling ref.
export function scrubBuildingPalmonRefs(buildings, validIds) {
  const out = {};
  for (const key of Object.keys(buildings)) {
    out[key] = buildings[key].map((inst) =>
      inst.palmon && !validIds.has(inst.palmon)
        ? { ...inst, palmon: '' }
        : inst,
    );
  }
  return out;
}
