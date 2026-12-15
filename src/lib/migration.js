// One-time localStorage migration off the old GitHub Pages origin.
//
// Palmon Tools moved from https://aeiti.github.io/palmon-tools/ to
// https://palmon.aeiti.dev/tools/. localStorage is origin-scoped, so saved
// profiles don't follow users across the move.
//
// We can't read the old origin's storage from the new one: browsers partition
// third-party storage, so a hidden iframe of the old origin only ever sees an
// empty, partitioned store — not the user's real first-party data. Instead the
// data rides across a top-level navigation, where each page is first-party when
// it runs: the old-site "we've moved" banner reads its own localStorage and
// links to the new site with the state in the URL fragment (#migrate=...). The
// fragment is never sent to a server. The new site imports it on load and
// strips the hash. The manual Backup export/import is the backstop.

export const LEGACY_ORIGIN = 'https://aeiti.github.io';
export const NEW_URL = 'https://palmon.aeiti.dev/tools/';

export const STORAGE_KEY = 'palmon-tools:v1';
export const MIGRATED_FLAG = 'palmon-tools:migrated';
export const MIGRATE_PARAM = 'migrate';

// Minimum shape check for a Palmon Tools state object: a non-empty profiles
// array is enough to recognize it. normalize() re-coerces every field on
// load, so this only has to recognize the handover, not validate it.
function looksLikeState(obj) {
  return (
    obj != null &&
    typeof obj === 'object' &&
    Array.isArray(obj.profiles) &&
    obj.profiles.length >= 1
  );
}

// Pure, DOM-free: given the raw localStorage string handed over from the old
// origin, return a JSON state string safe to store under STORAGE_KEY, or null
// when there's nothing usable (empty, invalid JSON, or wrong shape). Accepts
// both a raw state object (the legacy localStorage shape) and a backup
// envelope (unwrapping its `state`). Deliberately zod-free: the handover is
// the user's own data, which normalize() validates on load, so keeping the
// strict zod envelope check (parseImport) out of this path lets zod stay out
// of the initial bundle — it only loads for a manual backup import.
export function migrationStateFromLegacyRaw(raw) {
  if (typeof raw !== 'string' || raw.trim() === '') return null;
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  const state = looksLikeState(data?.state) ? data.state : data;
  return looksLikeState(state) ? JSON.stringify(state) : null;
}

// Pure: pull the decoded `migrate` payload out of a location.hash string
// (e.g. "#migrate=%7B...%7D"), or null when absent / undecodable.
export function migratePayloadFromHash(hash) {
  if (typeof hash !== 'string') return null;
  const match = hash.match(/[#&]migrate=([^&]*)/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return null;
  }
}

// Build the new-site URL that carries the current origin's saved state across
// as a URL fragment. Called from the old-origin banner. Falls back to the bare
// URL when there's nothing to carry.
export function newUrlWithMigration() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    /* storage blocked — just send them over without a payload */
  }
  if (!raw) return NEW_URL;
  return `${NEW_URL}#${MIGRATE_PARAM}=${encodeURIComponent(raw)}`;
}

function stripHash() {
  try {
    window.history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search,
    );
  } catch {
    /* ignore */
  }
}

// Run before render on the new site: if the URL carries a #migrate payload and
// we haven't migrated yet, import it and strip the hash. Synchronous, and a
// safe no-op when there's no payload or migration already happened. The
// MIGRATED_FLAG (not storage emptiness) is the one-time gate, so a user who
// opened the new site first — creating a default profile but no flag — still
// gets their real data when they later follow the old-site banner.
export function consumeMigrationHash() {
  if (typeof window === 'undefined') return false;
  try {
    if (localStorage.getItem(MIGRATED_FLAG)) {
      stripHash();
      return false;
    }
    const raw = migratePayloadFromHash(window.location.hash);
    if (!raw) return false;
    const stateJson = migrationStateFromLegacyRaw(raw);
    if (stateJson) {
      localStorage.setItem(STORAGE_KEY, stateJson);
      localStorage.setItem(MIGRATED_FLAG, new Date().toISOString());
      stripHash();
      return true;
    }
  } catch {
    /* storage blocked or malformed hash — fall through */
  }
  stripHash();
  return false;
}
