// Fallback handler for the Cloudflare Workers deployment.
//
// This Worker exists for one reason: deep links into the SPA used to answer
// with HTTP 404. The site serves two things from one assets directory —
// `/` is a hand-written static landing page, and `/tools/` is the React app —
// so neither of Cloudflare's built-in `not_found_handling` modes fits:
//
//   "404-page"                 serves the NEAREST 404.html with a 404 status.
//                              That was the old setting. It picked up
//                              `public/404.html`, the GitHub Pages SPA
//                              redirect shim, so every deep link answered 404
//                              and then bounced the browser through
//                              `/tools/?/<path>` before the app appeared.
//   "single-page-application"  serves the ROOT `/index.html` with 200. Here
//                              that is the landing page, so every deep link
//                              would render the wrong page.
//
// Hence `not_found_handling: "none"` plus this script. Cloudflare checks the
// assets directory first and only invokes the Worker when nothing matched, so
// real files are still served directly and this code never runs for them.
//
// Note we must NOT set `not_found_handling` to "single-page-application":
// that mode can answer navigation requests itself without invoking the
// Worker, which would take the decision below out of our hands.

const APP_BASE = '/tools/';
const APP_SHELL = '/tools/index.html';

// Does this request want the app shell, or is it a genuine miss?
//
// The test is the path alone, never a request header: a URL that
// sitemap.xml advertises must answer the same status to a browser, a
// crawler, a link-preview bot and curl. An earlier version keyed on
// `Accept: text/html`, which meant `/tools/type-chart` returned 200 to a
// browser and 404 to everything else — the very bug this Worker exists to
// fix, just narrowed.
//
// A route never carries a file extension and an asset always does, so the
// last segment decides. `src/lib/__tests__/appShellPaths.test.js` holds
// that assumption to account: it fails if any route or species key ever
// gains a dot, which would make this Worker 404 a real page.
function wantsAppShell(request, pathname) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  const lastSegment = pathname.split('/').pop();
  return !/\.[a-z0-9]+$/i.test(lastSegment);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (
      url.pathname.startsWith(APP_BASE) &&
      wantsAppShell(request, url.pathname)
    ) {
      const shell = await env.ASSETS.fetch(new URL(APP_SHELL, url));
      // The shell is a real file, so this is already a 200; rebuild the
      // response anyway so a future change to the assets config cannot
      // quietly reintroduce the bug this file was written to fix.
      return new Response(shell.body, {
        status: 200,
        statusText: 'OK',
        headers: shell.headers,
      });
    }

    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  },
};
