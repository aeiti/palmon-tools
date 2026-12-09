import { useState } from 'react';
import { LEGACY_ORIGIN } from '../../lib/migration.js';

// Shown only on the old GitHub Pages origin, pointing users at the new home.
// The move transfers saved data automatically (see lib/migration.js); this
// banner is the human-visible signpost and the manual-export backstop.
const NEW_URL = 'https://palmon.aeiti.dev/tools/';
const DISMISS_KEY = 'palmon-tools:moved-banner-dismissed';

function onLegacyOrigin() {
  try {
    return window.location.origin === LEGACY_ORIGIN;
  } catch {
    return false;
  }
}

function initiallyDismissed() {
  try {
    return localStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

export default function MovedBanner() {
  const [show, setShow] = useState(
    () => onLegacyOrigin() && !initiallyDismissed(),
  );

  if (!show) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
    setShow(false);
  };

  return (
    <div className="border-b border-amber-500/40 bg-amber-500/10 text-amber-100">
      <div className="mx-auto flex max-w-3xl items-start gap-3 px-4 py-2 text-sm">
        <p className="flex-1">
          Palmon Tools has moved to{' '}
          <a
            href={NEW_URL}
            className="font-semibold underline underline-offset-2 hover:text-white"
          >
            palmon.aeiti.dev/tools
          </a>
          . Your saved data transfers automatically the first time you open the
          new site. If anything is missing, export a backup from the Dashboard
          here and import it there.
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="shrink-0 rounded px-2 py-0.5 leading-none text-amber-200/80 transition-colors hover:bg-amber-500/20 hover:text-white"
        >
          ×
        </button>
      </div>
    </div>
  );
}
