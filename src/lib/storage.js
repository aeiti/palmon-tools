const STORAGE_KEY = 'palmon-tools:v1';

export const EXPORT_FORMAT = 'palmon-tools-backup';
export const EXPORT_VERSION = 1;

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota / private-mode errors
  }
}

export function buildExport(state) {
  return {
    format: EXPORT_FORMAT,
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    state,
  };
}

// Backup-file *import* validation lives in ./importBackup.js (it pulls in
// zod). Consumers dynamic-import it so zod stays out of the initial bundle:
//   const { parseImport } = await import('./importBackup.js');
