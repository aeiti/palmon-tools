import { useState } from 'react';
import { LEGACY_ORIGIN, NEW_URL, newUrlWithMigration } from '../../lib/migration.js';

// Shown only on the old GitHub Pages origin. The move is a one-click handoff:
// the link carries this origin's saved data to the new site in the URL fragment
// (see lib/migration.js), which the new site imports on arrival. Manual Backup
// export/import is the backstop.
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

  // Build the data-carrying URL at click time so it reflects the latest saved
  // state, not whatever existed when the banner first rendered.
  const go = (e) => {
    e.preventDefault();
    window.location.href = newUrlWithMigration();
  };

  return (
    <div className="border-b border-amber-500/40 bg-amber-500/10 text-amber-100">
      <div className="mx-auto flex max-w-3xl items-start gap-3 px-4 py-2 text-sm">
        <p className="flex-1">
          Palmon Tools has moved to{' '}
          <a
            href={NEW_URL}
            onClick={go}
            className="font-semibold underline underline-offset-2 hover:text-white"
          >
            palmon.aeiti.dev/tools
          </a>
          . Open the new site from this link to bring your saved data across. If
          anything is missing, export a backup from the Dashboard here and import
          it there.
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
