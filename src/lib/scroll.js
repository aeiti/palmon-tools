/*
 * Which navigations should land at the top of the page.
 *
 * The app is a BrowserRouter + <Routes> tree, not a data router, so React
 * Router's <ScrollRestoration /> is unavailable and nothing resets the scroll
 * position between routes: clicking a footer link from the bottom of a long
 * page left you at the bottom of the next one.
 *
 * Two kinds of navigation must be left alone, which is why this is a decision
 * rather than an unconditional scrollTo:
 *
 * - POP (back and forward). The browser has already restored the position the
 *   user left, and overriding it loses their place — the one case where
 *   staying put is the correct behaviour.
 * - Anything carrying a hash. The target decides where to go: Roster expands
 *   and scrolls to the `#palmon-<id>` card named in the URL on mount, so
 *   jumping to the top here would fight it and land nowhere useful.
 */
export function shouldScrollToTop({ navigationType, hash } = {}) {
  if (navigationType === 'POP') return false;
  if (hash) return false;
  return true;
}
