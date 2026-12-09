import { describe, expect, it } from 'vitest';
import { migrationStateFromLegacyRaw } from '../migration.js';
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
