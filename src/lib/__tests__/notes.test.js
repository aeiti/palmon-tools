import { describe, expect, it } from 'vitest';
import {
  emptyNote,
  noteLinkLabel,
  noteLinkOptionsFor,
  normalizeNote,
  normalizeNotes,
} from '../notes.js';

// Real catalog entries so the link helpers resolve against actual data.
const PALMON_KEY = 'abuzzinian';
const PALMON_NAME = 'Abuzzinian';
const BUILDING_KEY = 'camp';
const BUILDING_LABEL = 'Camp';

const isoParses = (s) => Number.isFinite(Date.parse(s));

describe('emptyNote', () => {
  it('returns a blank note in the "other" category with no link', () => {
    const n = emptyNote();
    expect(n.title).toBe('');
    expect(n.body).toBe('');
    expect(n.category).toBe('other');
    expect(n.link).toBeNull();
  });

  it('assigns an id and equal created/updated timestamps', () => {
    const n = emptyNote();
    expect(typeof n.id).toBe('string');
    expect(n.id.length).toBeGreaterThan(0);
    expect(isoParses(n.createdAt)).toBe(true);
    expect(n.updatedAt).toBe(n.createdAt);
  });
});

describe('normalizeNote', () => {
  it('returns null for nullish or non-object input', () => {
    expect(normalizeNote(null)).toBeNull();
    expect(normalizeNote(undefined)).toBeNull();
    expect(normalizeNote('note')).toBeNull();
    expect(normalizeNote(42)).toBeNull();
  });

  it('keeps a valid category and falls back to "other" otherwise', () => {
    expect(normalizeNote({ category: 'palmon' }).category).toBe('palmon');
    expect(normalizeNote({ category: 'nonsense' }).category).toBe('other');
    expect(normalizeNote({}).category).toBe('other');
  });

  it('trims the title and coerces a non-string title to ""', () => {
    expect(normalizeNote({ title: '  hi  ' }).title).toBe('hi');
    expect(normalizeNote({ title: 123 }).title).toBe('');
  });

  it('keeps the body as-is and coerces a non-string body to ""', () => {
    expect(normalizeNote({ body: '  spaced  ' }).body).toBe('  spaced  ');
    expect(normalizeNote({ body: null }).body).toBe('');
  });

  it('preserves a non-empty string id and generates one otherwise', () => {
    expect(normalizeNote({ id: 'keep-me' }).id).toBe('keep-me');
    expect(normalizeNote({ id: '' }).id).not.toBe('');
    expect(typeof normalizeNote({ id: 99 }).id).toBe('string');
  });

  it('normalizes a valid palmon link and drops an unknown key', () => {
    expect(normalizeNote({ link: { type: 'palmon', key: PALMON_KEY } }).link)
      .toEqual({ type: 'palmon', key: PALMON_KEY });
    expect(normalizeNote({ link: { type: 'palmon', key: 'ghost' } }).link)
      .toBeNull();
  });

  it('normalizes a valid building link and drops an unknown type', () => {
    expect(normalizeNote({ link: { type: 'building', key: BUILDING_KEY } }).link)
      .toEqual({ type: 'building', key: BUILDING_KEY });
    expect(normalizeNote({ link: { type: 'event', key: 'x' } }).link).toBeNull();
  });

  it('keeps a valid createdAt ISO string (round-tripped)', () => {
    const iso = '2026-05-01T12:00:00.000Z';
    expect(normalizeNote({ createdAt: iso }).createdAt).toBe(iso);
  });

  it('falls back to a fresh timestamp for an invalid createdAt', () => {
    const n = normalizeNote({ createdAt: 'not-a-date' });
    expect(isoParses(n.createdAt)).toBe(true);
  });

  it('falls updatedAt back to createdAt when updatedAt is invalid', () => {
    const iso = '2026-05-01T12:00:00.000Z';
    const n = normalizeNote({ createdAt: iso, updatedAt: 'garbage' });
    expect(n.updatedAt).toBe(iso);
  });
});

describe('normalizeNotes', () => {
  it('returns [] for non-array input', () => {
    expect(normalizeNotes(null)).toEqual([]);
    expect(normalizeNotes('nope')).toEqual([]);
    expect(normalizeNotes({})).toEqual([]);
  });

  it('drops items that normalize to null', () => {
    expect(normalizeNotes([null, 5, 'x'])).toEqual([]);
  });

  it('drops entirely-empty notes (no title, body, or link)', () => {
    expect(normalizeNotes([{ title: '', body: '' }])).toEqual([]);
  });

  it('keeps a note that only has a link', () => {
    const out = normalizeNotes([
      { link: { type: 'palmon', key: PALMON_KEY } },
    ]);
    expect(out).toHaveLength(1);
    expect(out[0].link).toEqual({ type: 'palmon', key: PALMON_KEY });
  });

  it('reassigns a duplicate id so every kept note is unique', () => {
    const out = normalizeNotes([
      { id: 'dup', title: 'first' },
      { id: 'dup', title: 'second' },
    ]);
    expect(out).toHaveLength(2);
    expect(out[0].id).not.toBe(out[1].id);
  });
});

describe('noteLinkLabel', () => {
  it('returns "" for a nullish link', () => {
    expect(noteLinkLabel(null)).toBe('');
    expect(noteLinkLabel(undefined)).toBe('');
  });

  it('returns the species name for a palmon link', () => {
    expect(noteLinkLabel({ type: 'palmon', key: PALMON_KEY })).toBe(PALMON_NAME);
  });

  it('returns the building label for a building link', () => {
    expect(noteLinkLabel({ type: 'building', key: BUILDING_KEY }))
      .toBe(BUILDING_LABEL);
  });

  it('returns "" for an unknown key or type', () => {
    expect(noteLinkLabel({ type: 'palmon', key: 'ghost' })).toBe('');
    expect(noteLinkLabel({ type: 'event', key: 'x' })).toBe('');
  });
});

describe('noteLinkOptionsFor', () => {
  it('returns [] for an unknown type', () => {
    expect(noteLinkOptionsFor('event')).toEqual([]);
    expect(noteLinkOptionsFor(undefined)).toEqual([]);
  });

  it('maps palmon species to {value: key, label: name}', () => {
    // Note: the palmon catalog is already alphabetical, so a sortedness
    // assertion here would be vacuous — the building case below proves the
    // sort. Here we pin the shape and the key→name mapping instead.
    const opts = noteLinkOptionsFor('palmon');
    expect(opts.length).toBeGreaterThan(0);
    const hit = opts.find((o) => o.value === PALMON_KEY);
    expect(hit).toEqual({ value: PALMON_KEY, label: PALMON_NAME });
  });

  it('returns options sorted by label for building', () => {
    const opts = noteLinkOptionsFor('building');
    expect(opts.length).toBeGreaterThan(0);
    const labels = opts.map((o) => o.label);
    expect(labels).toEqual([...labels].sort((a, b) => a.localeCompare(b)));
  });
});
