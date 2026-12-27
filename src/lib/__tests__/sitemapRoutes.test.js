/*
 * public/sitemap.xml is what Search Console indexes the site from, and its
 * own comment says to update it by hand. That is the same arrangement that
 * let root-static/index.html ship a link to a withdrawn tool — a list of
 * routes maintained apart from the registry drifts, and nothing fails when
 * it does. A sitemap that drifts either advertises pages that are gone or
 * hides pages that exist, and neither shows up in a build.
 *
 * These tests are the join the file cannot make for itself. They are the
 * sibling of landingLinks.test.js, over the same registry.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { SECTIONS, toolsInSection } from '../../tools.js';

const ORIGIN = 'https://palmon.aeiti.dev';

const xml = readFileSync(
  fileURLToPath(new URL('../../../public/sitemap.xml', import.meta.url)),
  'utf8',
);

const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

// The landing page is not part of the app, so it is named here rather than
// derived from the registry.
const LANDING_PAGE = `${ORIGIN}/`;

// Every tool the nav offers. Deliberately the tool registry and NOT ROUTES:
// a withdrawn tool keeps its ROUTES entry so its path still resolves (it
// redirects home), so ROUTES would accept `/planner` as registered long
// after the nav stopped offering it. An earlier version of this file made
// that mistake and the test passed with `/planner` in the sitemap.
const navTools = [
  ...toolsInSection(SECTIONS.TOP),
  ...toolsInSection(SECTIONS.PROFILE),
  ...toolsInSection(SECTIONS.REFERENCE),
  ...toolsInSection(SECTIONS.INVENTORY),
];

// A tool's path is app-relative, with the app index at '/'.
function urlFor(path) {
  return path === '/' ? `${ORIGIN}/tools/` : `${ORIGIN}/tools${path}`;
}

const navUrls = navTools.map((t) => urlFor(t.path));

describe('sitemap', () => {
  it('parses, and knows the tools it is checking against', () => {
    // Both guards below compare two lists. If either list comes out empty —
    // a changed registry field, a regex that stopped matching — they pass
    // while checking nothing. An earlier version of this file resolved
    // tools through a field that does not exist (`t.route`), so the
    // expected list was empty and removing a tool from the sitemap did not
    // fail anything.
    expect(locs.length).toBeGreaterThan(10);
    expect(navUrls.length).toBeGreaterThan(10);
    expect(navUrls).toContain(`${ORIGIN}/tools/roster`);
  });

  it('lists only absolute production URLs', () => {
    expect(locs.filter((u) => !u.startsWith(`${ORIGIN}/`))).toEqual([]);
  });

  it('has no duplicate entries', () => {
    expect(locs.length).toBe(new Set(locs).size);
  });

  it('lists every tool the nav offers', () => {
    expect(navUrls.filter((u) => !locs.includes(u))).toEqual([]);
  });

  it('lists no URL the nav does not offer', () => {
    // A withdrawn tool is unfinished: advertising it to a search engine
    // points a crawler at a redirect and a reader at a page that is gone.
    const allowed = new Set([LANDING_PAGE, ...navUrls]);
    expect(locs.filter((u) => !allowed.has(u))).toEqual([]);
  });

  it('is served at the origin root, so it may list the landing page', () => {
    // A sitemap may only list URLs at or below its own directory. Vite
    // emits this at /tools/sitemap.xml, which cannot cover the landing page
    // at /, so the build copies it to /sitemap.xml. If that copy step ever
    // goes, the first entry below stops being covered.
    const pkg = JSON.parse(
      readFileSync(
        fileURLToPath(new URL('../../../package.json', import.meta.url)),
        'utf8',
      ),
    );
    expect(locs).toContain(LANDING_PAGE);
    expect(pkg.scripts.build).toContain('dist/sitemap.xml');
  });
});
