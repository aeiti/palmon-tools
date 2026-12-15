import { describe, expect, it } from 'vitest';
import {
  applyCampLevel,
  clampCampLevel,
  makeId,
  makeProfile,
  normalize,
  parseNonNegativeInt,
  scrubBuildingPalmonRefs,
  syncProfileCampLevel,
} from '../profileState.js';
import { MAX_BUILDING_LEVEL } from '../data/buildings.js';

// A minimal profile shape with two camp instances, so tests can confirm only
// the first instance carries the camp level.
const profileWithCamp = (level, camp0Level) => ({
  level,
  buildings: { camp: [{ level: camp0Level }, { level: 7 }] },
});

describe('parseNonNegativeInt', () => {
  it('returns null for nullish input', () => {
    expect(parseNonNegativeInt(null)).toBeNull();
    expect(parseNonNegativeInt(undefined)).toBeNull();
  });

  it('returns null for empty or whitespace-only strings', () => {
    expect(parseNonNegativeInt('')).toBeNull();
    expect(parseNonNegativeInt('   ')).toBeNull();
  });

  it('distinguishes 0 (set) from "" (not set)', () => {
    expect(parseNonNegativeInt('0')).toBe(0);
    expect(parseNonNegativeInt(0)).toBe(0);
  });

  it('strips a leading "#" from server numbers', () => {
    expect(parseNonNegativeInt('#42')).toBe(42);
  });

  it('honors K / M / B suffixes via parseCompact', () => {
    expect(parseNonNegativeInt('1.5M')).toBe(1500000);
    expect(parseNonNegativeInt('400k')).toBe(400000);
  });

  it('floors fractional values', () => {
    expect(parseNonNegativeInt('5.9')).toBe(5);
  });

  it('returns null for negatives and unparseable input', () => {
    expect(parseNonNegativeInt('-3')).toBeNull();
    expect(parseNonNegativeInt('garbage')).toBeNull();
  });

  it('accepts a numeric argument the same as its string form', () => {
    expect(parseNonNegativeInt(42)).toBe(parseNonNegativeInt('42'));
  });
});

describe('clampCampLevel', () => {
  it('returns 0 for non-positive or non-finite input', () => {
    expect(clampCampLevel(0)).toBe(0);
    expect(clampCampLevel(-5)).toBe(0);
    expect(clampCampLevel(NaN)).toBe(0);
    expect(clampCampLevel(Infinity)).toBe(0);
  });

  it('floors a fractional level', () => {
    expect(clampCampLevel(5.9)).toBe(5);
  });

  it('passes through a level within range', () => {
    expect(clampCampLevel(12)).toBe(12);
  });

  it('clamps to MAX_BUILDING_LEVEL', () => {
    expect(clampCampLevel(999)).toBe(MAX_BUILDING_LEVEL);
  });
});

describe('applyCampLevel', () => {
  it('writes the level to profile.level and the first camp instance', () => {
    const out = applyCampLevel(profileWithCamp(null, 0), 12);
    expect(out.level).toBe(12);
    expect(out.buildings.camp[0].level).toBe(12);
  });

  it('leaves other camp instances untouched', () => {
    const out = applyCampLevel(profileWithCamp(null, 0), 12);
    expect(out.buildings.camp[1].level).toBe(7);
  });

  it('stores level 0 as null on the profile but 0 on the instance', () => {
    const out = applyCampLevel(profileWithCamp(5, 5), 0);
    expect(out.level).toBeNull();
    expect(out.buildings.camp[0].level).toBe(0);
  });

  it('clamps before writing', () => {
    const out = applyCampLevel(profileWithCamp(null, 0), 999);
    expect(out.level).toBe(MAX_BUILDING_LEVEL);
    expect(out.buildings.camp[0].level).toBe(MAX_BUILDING_LEVEL);
  });

  it('does not mutate the input profile', () => {
    const input = profileWithCamp(null, 0);
    applyCampLevel(input, 12);
    expect(input.level).toBeNull();
    expect(input.buildings.camp[0].level).toBe(0);
  });
});

describe('syncProfileCampLevel', () => {
  it('raises the camp instance to match a higher profile level', () => {
    const out = syncProfileCampLevel(profileWithCamp(10, 5));
    expect(out.level).toBe(10);
    expect(out.buildings.camp[0].level).toBe(10);
  });

  it('raises the profile level to match a higher camp instance', () => {
    const out = syncProfileCampLevel(profileWithCamp(3, 20));
    expect(out.level).toBe(20);
    expect(out.buildings.camp[0].level).toBe(20);
  });

  it('keeps both at 0/null when neither is set', () => {
    const out = syncProfileCampLevel(profileWithCamp(null, 0));
    expect(out.level).toBeNull();
    expect(out.buildings.camp[0].level).toBe(0);
  });
});

describe('scrubBuildingPalmonRefs', () => {
  it('clears an assignment pointing at an unknown palmon id', () => {
    const buildings = {
      stable: [{ palmon: 'gone' }, { palmon: 'p1' }],
    };
    const out = scrubBuildingPalmonRefs(buildings, new Set(['p1']));
    expect(out.stable[0].palmon).toBe('');
    expect(out.stable[1].palmon).toBe('p1');
  });

  it('leaves an already-empty assignment as-is', () => {
    const buildings = { camp: [{ palmon: '' }] };
    const out = scrubBuildingPalmonRefs(buildings, new Set());
    expect(out.camp[0].palmon).toBe('');
  });

  it('preserves other instance fields when clearing', () => {
    const buildings = { stable: [{ palmon: 'gone', level: 4 }] };
    const out = scrubBuildingPalmonRefs(buildings, new Set());
    expect(out.stable[0]).toEqual({ palmon: '', level: 4 });
  });

  it('does not mutate the input', () => {
    const buildings = { stable: [{ palmon: 'gone' }] };
    scrubBuildingPalmonRefs(buildings, new Set());
    expect(buildings.stable[0].palmon).toBe('gone');
  });
});

describe('makeId', () => {
  it('returns a non-empty string', () => {
    expect(typeof makeId()).toBe('string');
    expect(makeId().length).toBeGreaterThan(0);
  });

  it('returns a different id on each call', () => {
    expect(makeId()).not.toBe(makeId());
  });
});

describe('makeProfile', () => {
  it('builds a profile with the given name and a generated id', () => {
    const p = makeProfile('Alpha');
    expect(p.name).toBe('Alpha');
    expect(typeof p.id).toBe('string');
    expect(p.id.length).toBeGreaterThan(0);
  });

  it('starts every detail field unset and the collections empty', () => {
    const p = makeProfile('Alpha');
    expect(p.ign).toBe('');
    expect(p.level).toBeNull();
    expect(p.palmons).toEqual([]);
    expect(p.equipment).toEqual([]);
    expect(p.notes).toEqual([]);
  });

  it('gives two profiles distinct ids', () => {
    expect(makeProfile('a').id).not.toBe(makeProfile('b').id);
  });
});

describe('normalize', () => {
  it('returns a single "Main" profile with a matching activeProfileId for nullish input', () => {
    for (const input of [null, undefined, {}, { profiles: [] }, { profiles: 'x' }]) {
      const out = normalize(input);
      expect(out.profiles).toHaveLength(1);
      expect(out.profiles[0].name).toBe('Main');
      expect(out.activeProfileId).toBe(out.profiles[0].id);
    }
  });

  it('fills defaults for a sparse stored profile', () => {
    const p = normalize({ profiles: [{}] }).profiles[0];
    expect(p.name).toBe('Untitled');
    expect(p.ign).toBe('');
    expect(p.server).toBeNull();
    expect(p.level).toBeNull();
    expect(typeof p.id).toBe('string');
    expect(Array.isArray(p.buildings.camp)).toBe(true);
  });

  it('keeps a stored id and generates one when absent', () => {
    expect(normalize({ profiles: [{ id: 'keep' }] }).profiles[0].id).toBe('keep');
    expect(normalize({ profiles: [{}] }).profiles[0].id).not.toBe('');
  });

  it('keeps a valid activeProfileId and falls back to the first profile otherwise', () => {
    expect(
      normalize({ activeProfileId: 'b', profiles: [{ id: 'a' }, { id: 'b' }] })
        .activeProfileId,
    ).toBe('b');
    expect(
      normalize({ activeProfileId: 'zzz', profiles: [{ id: 'a' }, { id: 'b' }] })
        .activeProfileId,
    ).toBe('a');
  });

  it('parses the editable number fields, dropping negatives', () => {
    const p = normalize({
      profiles: [{ level: '12', server: '#5', power: '1.5M', vip: '-3' }],
    }).profiles[0];
    expect(p.level).toBe(12);
    expect(p.server).toBe(5);
    expect(p.power).toBe(1500000);
    expect(p.vip).toBeNull();
  });

  it('reconciles the camp building level with the profile level', () => {
    const p = normalize({ profiles: [{ level: 12 }] }).profiles[0];
    expect(p.buildings.camp[0].level).toBe(12);
  });
});
