import { describe, expect, it } from 'vitest';
import {
  migratePayloadFromHash,
  migrationStateFromLegacyRaw,
} from '../migration.js';
import { buildExport } from '../storage.js';

const validState = {
  activeProfileId: 'p1',
  profiles: [{ id: 'p1', name: 'Main' }],
};

describe('migrationStateFromLegacyRaw', () => {
  it('returns null for empty / nullish / whitespace input', () => {
    expect(migrationStateFromLegacyRaw(null)).toBeNull();
    expect(migrationStateFromLegacyRaw(undefined)).toBeNull();
    expect(migrationStateFromLegacyRaw('')).toBeNull();
    expect(migrationStateFromLegacyRaw('   ')).toBeNull();
  });

  it('returns null for non-string input', () => {
    expect(migrationStateFromLegacyRaw({})).toBeNull();
    expect(migrationStateFromLegacyRaw(42)).toBeNull();
  });

  it('returns null for invalid JSON', () => {
    expect(migrationStateFromLegacyRaw('{not json')).toBeNull();
  });

  it('returns null for JSON that is not a Palmon Tools state', () => {
    expect(migrationStateFromLegacyRaw('{"foo":1}')).toBeNull();
    expect(migrationStateFromLegacyRaw('{"profiles":[]}')).toBeNull();
  });

  it('accepts a raw state object (the legacy localStorage shape)', () => {
    const out = migrationStateFromLegacyRaw(JSON.stringify(validState));
    expect(out).not.toBeNull();
    expect(JSON.parse(out)).toEqual(validState);
  });

  it('accepts a backup envelope and unwraps it to the state', () => {
    const out = migrationStateFromLegacyRaw(
      JSON.stringify(buildExport(validState)),
    );
    expect(out).not.toBeNull();
    expect(JSON.parse(out)).toEqual(validState);
  });
});

describe('migratePayloadFromHash', () => {
  it('returns null when there is no migrate param', () => {
    expect(migratePayloadFromHash('')).toBeNull();
    expect(migratePayloadFromHash('#')).toBeNull();
    expect(migratePayloadFromHash('#/roster')).toBeNull();
    expect(migratePayloadFromHash(null)).toBeNull();
  });

  it('decodes the migrate param from the hash', () => {
    expect(migratePayloadFromHash('#migrate=hello')).toBe('hello');
    expect(migratePayloadFromHash('#migrate=%7B%22a%22%3A1%7D')).toBe(
      '{"a":1}',
    );
  });

  it('finds migrate even when it is not the first param', () => {
    expect(migratePayloadFromHash('#foo=1&migrate=bar')).toBe('bar');
  });

  it('returns null on an undecodable payload', () => {
    expect(migratePayloadFromHash('#migrate=%zz')).toBeNull();
  });

  it('round-trips a real state through encodeURIComponent', () => {
    const raw = JSON.stringify(validState);
    const hash = `#migrate=${encodeURIComponent(raw)}`;
    expect(migratePayloadFromHash(hash)).toBe(raw);
    expect(JSON.parse(migrationStateFromLegacyRaw(migratePayloadFromHash(hash)))).toEqual(
      validState,
    );
  });
});
