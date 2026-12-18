// Pure profile-state helpers extracted from useProfiles so they can be unit
// tested without a React renderer. These cover profile construction, the
// load-time `normalize` pass over persisted state, number parsing of the
// editable profile detail fields, camp-level derivation, and orphaned
// building ref cleanup. Stateful CRUD and persistence stay in the hook.

import { parseCompact } from './format.js';
import { MAX_BUILDING_LEVEL } from './data/buildings.js';
import { emptyBuildings, normalizeBuildings } from './buildings.js';
import { emptyInventory } from './speedups.js';
import {
  emptySandstormSpeedups,
  normalizeSandstormSpeedups,
} from './sandstormSpeedups.js';
import { emptyChests, normalizeChests } from './chests.js';
import {
  emptyLeveledOverrides,
  emptyOnHand,
  normalizeLeveledOverrides,
  normalizeOnHand,
} from './resourceTotals.js';
import {
  emptyCustomOther,
  emptyOther,
  normalizeCustomOther,
  normalizeOther,
} from './other.js';
import { emptyMounts, normalizeMounts } from './mounts.js';
import { normalizeEquipmentList, syncEquipmentAssignments } from './equipment.js';
import { normalizeNotes } from './notes.js';
import { emptyCollected, normalizeCollected } from './collection.js';
import { normalizePalmonList } from './palmon.js';
import { emptyPlanner, normalizePlanner } from './plannerState.js';
import { emptyMastery, normalizeMastery } from './campMastery.js';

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

export function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function emptyDetails() {
  return {
    ign: '',
    server: null,
    guild: '',
    level: null,
    vip: null,
    power: null,
    kills: null,
  };
}

export function makeProfile(name) {
  return {
    id: makeId(),
    name,
    ...emptyDetails(),
    inventory: emptyInventory(),
    sandstormSpeedups: emptySandstormSpeedups(),
    chests: emptyChests(),
    leveledChestOverrides: emptyLeveledOverrides(),
    onHand: emptyOnHand(),
    other: emptyOther(),
    customOther: emptyCustomOther(),
    buildings: emptyBuildings(),
    mounts: emptyMounts(),
    palmons: [],
    collected: emptyCollected(),
    equipment: [],
    notes: [],
    planner: emptyPlanner(),
    mastery: emptyMastery(),
  };
}

function defaultState() {
  const p = makeProfile('Main');
  return { activeProfileId: p.id, profiles: [p] };
}

// Load-time pass over persisted state: coerces each stored profile into the
// current shape (normalizing every sub-collection, parsing the editable
// number fields, scrubbing orphaned building refs and reconciling the camp
// level) and guarantees a valid activeProfileId. Falls back to a fresh
// default state when the input is missing or has no profiles.
export function normalize(state) {
  if (!state || !Array.isArray(state.profiles) || state.profiles.length === 0) {
    return defaultState();
  }
  const profiles = state.profiles.map((p) => {
    const palmons0 = normalizePalmonList(p.palmons);
    const palmonIds = new Set(palmons0.map((pm) => pm.id));
    const buildings = scrubBuildingPalmonRefs(
      normalizeBuildings(p.buildings),
      palmonIds,
    );
    const { equipment, palmons } = syncEquipmentAssignments(
      normalizeEquipmentList(p.equipment),
      palmons0,
    );
    return syncProfileCampLevel({
      id: p.id || makeId(),
      name: p.name || 'Untitled',
      ign: typeof p.ign === 'string' ? p.ign : '',
      server: parseNonNegativeInt(p.server),
      guild: typeof p.guild === 'string' ? p.guild : '',
      level: parseNonNegativeInt(p.level),
      vip: parseNonNegativeInt(p.vip),
      power: parseNonNegativeInt(p.power),
      kills: parseNonNegativeInt(p.kills),
      inventory: { ...emptyInventory(), ...(p.inventory || {}) },
      sandstormSpeedups: normalizeSandstormSpeedups(p.sandstormSpeedups),
      chests: normalizeChests(p.chests),
      leveledChestOverrides: normalizeLeveledOverrides(p.leveledChestOverrides),
      onHand: normalizeOnHand(p.onHand),
      customOther: normalizeCustomOther(p.customOther),
      other: normalizeOther(p.other, normalizeCustomOther(p.customOther)),
      buildings,
      mounts: normalizeMounts(p.mounts),
      palmons,
      collected: normalizeCollected(p.collected),
      equipment,
      notes: normalizeNotes(p.notes),
      planner: normalizePlanner(p.planner),
      mastery: normalizeMastery(p.mastery),
    });
  });
  const activeProfileId = profiles.find((p) => p.id === state.activeProfileId)
    ? state.activeProfileId
    : profiles[0].id;
  return { activeProfileId, profiles };
}
