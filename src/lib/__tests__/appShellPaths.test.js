import { describe, expect, it } from 'vitest';
import { ROUTES } from '../../routes.js';
import { PALMON_SPECIES } from '../data/palmon.js';

// worker/index.js decides whether an unmatched request gets the app shell or
// a 404 by looking at one thing: whether the last path segment carries a file
// extension. No extension means a route, an extension means an asset.
//
// That rule is only safe while no real URL contains a dot. These tests hold
// it to account. If one fails, the Worker would answer 404 for a page that
// exists — fix the Worker's rule, do not loosen the test.
const LOOKS_LIKE_A_FILE = /\.[a-z0-9]+$/i;

describe('app shell paths carry no file extension', () => {
  const routeValues = Object.values(ROUTES).filter(
    (r) => typeof r === 'string',
  );

  it('has routes to check', () => {
    // Guards against the suite passing because the import shape changed.
    expect(routeValues.length).toBeGreaterThan(5);
  });

  it.each(routeValues)('route %s has no extension', (route) => {
    const lastSegment = route.split('/').pop();
    expect(LOOKS_LIKE_A_FILE.test(lastSegment)).toBe(false);
  });

  it('every species key is a plain slug', () => {
    // These become the last segment of /tools/palmon/species/<key>.
    const keys = PALMON_SPECIES.map((p) => p.key);
    expect(keys.length).toBeGreaterThan(50);
    expect(keys.filter((k) => LOOKS_LIKE_A_FILE.test(k))).toEqual([]);
    expect(keys.filter((k) => !/^[a-z0-9-]+$/i.test(k))).toEqual([]);
  });
});
