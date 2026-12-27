/*
 * root-static/index.html is the palmon.aeiti.dev front door. It is plain
 * HTML served without the build, so it cannot import the tool registry —
 * its links are hand-written and drift silently when a tool is added,
 * renamed or unregistered. (It shipped a link to Planner for exactly that
 * reason: Planner had been pulled from the registry and now redirects home.)
 *
 * These tests are the join the file cannot make for itself.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { SECTIONS, toolsInSection } from '../../tools.js';
import { ROUTES } from '../../routes.js';

const html = readFileSync(
  fileURLToPath(new URL('../../../root-static/index.html', import.meta.url)),
  'utf8',
);

// Every /tools/... href on the page, deduped, as an app-relative route.
const linkedRoutes = [
  ...new Set(
    [...html.matchAll(/href="\/tools(\/[^"#?]*)?"/g)].map(
      (m) => m[1]?.replace(/\/$/, '') || ROUTES.home,
    ),
  ),
];

const listed = [
  ...toolsInSection(SECTIONS.PROFILE),
  ...toolsInSection(SECTIONS.REFERENCE),
];

describe('landing page links', () => {
  it('only links routes the app actually registers', () => {
    const registered = new Set([
      ...Object.values(ROUTES).filter((p) => !p.includes(':')),
    ]);
    const unknown = linkedRoutes.filter((p) => !registered.has(p));
    expect(unknown).toEqual([]);
  });

  it('does not link a route that only redirects away', () => {
    // An unregistered tool is unfinished or withdrawn; the front door must
    // not advertise it, even though its path still resolves.
    const registeredPaths = new Set(
      [
        ...toolsInSection(SECTIONS.TOP),
        ...listed,
        ...toolsInSection(SECTIONS.INVENTORY),
      ].map((t) => t.path),
    );
    const dangling = linkedRoutes.filter((p) => !registeredPaths.has(p));
    expect(dangling).toEqual([]);
  });

  it('links every tool the nav offers', () => {
    const missing = listed
      .filter((t) => !linkedRoutes.includes(t.path))
      .map((t) => t.label);
    expect(missing).toEqual([]);
  });

  it('names each tool exactly as the app does', () => {
    const misnamed = listed.filter(
      (t) => !html.includes(`>${t.label}</strong>`),
    );
    expect(misnamed.map((t) => t.label)).toEqual([]);
  });
});
