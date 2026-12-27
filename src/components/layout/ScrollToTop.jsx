import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { shouldScrollToTop } from '../../lib/scroll.js';

/*
 * Renders nothing; resets the scroll position on route changes that deserve
 * it. See src/lib/scroll.js for which those are and why the rest are left
 * alone. Mounted once, inside the router.
 */
export default function ScrollToTop() {
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();

  // Keyed on location.key, not pathname: the key changes on every
  // navigation, so clicking a link to the page you are already on — the
  // footer's "Dashboard" while on the Dashboard — still takes you to the
  // top. On the first render the key is "default" and the type is POP, so
  // a fresh page load is left where the browser put it.
  useEffect(() => {
    if (!shouldScrollToTop({ navigationType, hash })) return;
    // Two-arg form: always instant, and unlike { behavior: 'instant' } it
    // needs no support check. A smooth scroll would animate the whole length
    // of a long page while the next one is already rendering.
    window.scrollTo(0, 0);
  }, [key, hash, navigationType]);

  return null;
}
