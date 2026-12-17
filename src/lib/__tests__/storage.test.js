import { describe, expect, it } from 'vitest';
import { buildExport } from '../storage.js';

const SAMPLE_STATE = {
  activeProfileId: 'p1',
  profiles: [{ id: 'p1', name: 'Main' }],
};

describe('buildExport', () => {
  it('wraps state with format, version, exportedAt, and the state itself', () => {
    const payload = buildExport(SAMPLE_STATE);
    expect(payload.format).toBe('palmon-tools-backup');
    expect(payload.version).toBe(1);
    expect(typeof payload.exportedAt).toBe('string');
    expect(payload.state).toBe(SAMPLE_STATE);
  });

  it('exportedAt is a parseable ISO string', () => {
    const payload = buildExport(SAMPLE_STATE);
    expect(Number.isFinite(Date.parse(payload.exportedAt))).toBe(true);
  });
});
