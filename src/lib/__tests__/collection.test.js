import { describe, expect, it } from 'vitest';
import {
  emptyCollected,
  isCollected,
  normalizeCollected,
  toggleCollected,
} from '../collection.js';
import { PALMON_SPECIES } from '../data/palmon.js';

// Two keys known to exist in the catalog, picked dynamically so the test
// survives catalog renames.
const [A, B] = PALMON_SPECIES.map((s) => s.key);
const UNKNOWN = '__not_a_species__';

describe('emptyCollected', () => {
  it('starts empty', () => {
    expect(emptyCollected()).toEqual([]);
  });
});

describe('normalizeCollected', () => {
  it('returns [] for non-array input', () => {
    expect(normalizeCollected(null)).toEqual([]);
    expect(normalizeCollected(undefined)).toEqual([]);
    expect(normalizeCollected('x')).toEqual([]);
    expect(normalizeCollected({})).toEqual([]);
  });

  it('drops unknown keys and non-strings', () => {
    expect(normalizeCollected([A, UNKNOWN, 42, null, B])).toEqual([A, B]);
  });

  it('dedupes, keeping first occurrence order', () => {
    expect(normalizeCollected([B, A, B, A])).toEqual([B, A]);
  });
});

describe('isCollected', () => {
  it('reports membership', () => {
    expect(isCollected([A], A)).toBe(true);
    expect(isCollected([A], B)).toBe(false);
    expect(isCollected(null, A)).toBe(false);
  });
});

describe('toggleCollected', () => {
  it('adds a key that is absent', () => {
    expect(toggleCollected([], A)).toEqual([A]);
  });

  it('removes a key that is present', () => {
    expect(toggleCollected([A, B], A)).toEqual([B]);
  });

  it('ignores an unknown key', () => {
    expect(toggleCollected([A], UNKNOWN)).toEqual([A]);
  });

  it('tolerates non-array input', () => {
    expect(toggleCollected(null, A)).toEqual([A]);
    expect(toggleCollected(undefined, UNKNOWN)).toEqual([]);
  });

  it('does not mutate the input array', () => {
    const input = [A];
    const out = toggleCollected(input, B);
    expect(input).toEqual([A]);
    expect(out).toEqual([A, B]);
  });
});
