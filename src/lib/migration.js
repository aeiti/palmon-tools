// One-time localStorage migration off the old GitHub Pages origin.
//
// Palmon Tools moved from https://aeiti.github.io/palmon-tools/ to
// https://palmon.aeiti.dev/tools/. localStorage is origin-scoped, so a user's
// saved profiles don't follow them across the move. On the new origin's first
// load (empty storage), we pull the old data through a hidden iframe pointed
// at `bridge.html` on the old origin, which postMessages the saved state back
// — targeted only at the new origin.
//
// The whole thing is origin-gated: it only runs when served from the new
// origin, so it's a safe no-op on localhost, previews, and the frozen old
// site. The `parseImport` validation is shared with the manual Backup import,
// which is the backstop for anyone this auto-path misses.

import { parseImport } from './storage.js';

export const LEGACY_ORIGIN = 'https://aeiti.github.io';
export const LEGACY_BRIDGE_URL =
  'https://aeiti.github.io/palmon-tools/bridge.html';
export const NEW_ORIGIN = 'https://palmon.aeiti.dev';

export const STORAGE_KEY = 'palmon-tools:v1';
export const MIGRATED_FLAG = 'palmon-tools:migrated';

export const MIGRATION_MSG = 'palmon-tools:migration';
export const MIGRATION_REQUEST_MSG = 'palmon-tools:migration-request';

// Pure, DOM-free core: given the raw localStorage string the legacy origin
// sent, return a JSON state string safe to store under STORAGE_KEY, or null
// when there's nothing usable (empty, invalid JSON, or wrong shape). Reuses
// parseImport so a raw state object and a backup envelope are both accepted
// and validated exactly as a manual import would be.
export function migrationStateFromLegacyRaw(raw) {
  if (typeof raw !== 'string' || raw.trim() === '') return null;
  try {
    const state = parseImport(raw);
    return JSON.stringify(state);
  } catch {
    return null;
  }
}

// Only attempt the pull on the real new origin, when nothing is stored yet and
// we haven't already migrated. Any storage access that throws (private mode)
// means we can't safely write the result, so don't bother.
export function shouldAttemptMigration() {
  if (typeof window === 'undefined') return false;
  if (window.location.origin !== NEW_ORIGIN) return false;
  try {
    if (localStorage.getItem(MIGRATED_FLAG)) return false;
    if (localStorage.getItem(STORAGE_KEY)) return false;
  } catch {
    return false;
  }
  return true;
}

// Resolves true when data was transferred, false otherwise. Always resolves
// (never rejects) so the caller can render regardless. The migrated flag is
// set on any definitive answer from the old origin (data or explicitly none),
// but NOT on timeout — a timeout is likely transient (old origin briefly
// unreachable), so a later visit can retry while storage is still empty.
export function maybeMigrateFromLegacyOrigin({ timeoutMs = 3500 } = {}) {
  return new Promise((resolve) => {
    if (!shouldAttemptMigration()) {
      resolve(false);
      return;
    }

    let settled = false;
    let iframe = null;

    const finish = (migrated, markDone) => {
      if (settled) return;
      settled = true;
      window.removeEventListener('message', onMessage);
      if (iframe && iframe.parentNode) iframe.parentNode.removeChild(iframe);
      if (markDone) {
        try {
          localStorage.setItem(MIGRATED_FLAG, new Date().toISOString());
        } catch {
          /* ignore */
        }
      }
      resolve(migrated);
    };

    function onMessage(e) {
      if (e.origin !== LEGACY_ORIGIN) return;
      if (!e.data || e.data.type !== MIGRATION_MSG) return;
      const stateJson = migrationStateFromLegacyRaw(e.data.data);
      if (stateJson) {
        try {
          localStorage.setItem(STORAGE_KEY, stateJson);
          finish(true, true);
          return;
        } catch {
          /* couldn't write — fall through to a non-migrated finish */
        }
      }
      // Old origin answered but had nothing (or we couldn't store it): done.
      finish(false, true);
    }

    window.addEventListener('message', onMessage);

    try {
      iframe = document.createElement('iframe');
      iframe.setAttribute('aria-hidden', 'true');
      iframe.setAttribute('tabindex', '-1');
      iframe.style.display = 'none';
      iframe.src = LEGACY_BRIDGE_URL;
      iframe.addEventListener('load', () => {
        try {
          iframe.contentWindow.postMessage(
            { type: MIGRATION_REQUEST_MSG },
            LEGACY_ORIGIN,
          );
        } catch {
          /* bridge responds on its own load too */
        }
      });
      document.body.appendChild(iframe);
    } catch {
      finish(false, false);
      return;
    }

    setTimeout(() => finish(false, false), timeoutMs);
  });
}
