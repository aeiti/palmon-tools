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

// A navigation is a request the browser makes for a page, and it is the only
// kind that should fall back to the app shell. Testing `Accept` rather than
// guessing at file extensions keeps two cases right that an extension test
// gets wrong: a route whose last segment happens to contain a dot is still a
// page, and a missing `.js` or `.css` must stay a 404 rather than become a
// 200 of HTML that the browser then fails to parse.
function isNavigation(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  return (request.headers.get('Accept') || '').includes('text/html');
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith(APP_BASE) && isNavigation(request)) {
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
