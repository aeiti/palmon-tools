// Single source of truth for in-app route paths. Always prefer ROUTES.<name>
// over a string literal — that way rename refactors stay grep-able and
// autocomplete works at every call site.

export const ROUTES = {
  home: '/',
  about: '/about',
  buildings: '/buildings',
  campMastery: '/camp-mastery',
  catalog: '/catalog',
  evolutions: '/evolutions',
  inventory: '/inventory',
  inventoryEquipment: '/inventory/equipment',
  inventoryOther: '/inventory/other',
  inventoryResources: '/inventory/resources',
  inventorySpeedups: '/inventory/speedups',
  mountReference: '/mount-reference',
  mounts: '/mounts',
  notes: '/notes',
  palmiteAuras: '/palmite-auras',
  palmonSpecies: '/palmon/species/:speciesKey',
  planner: '/planner',
  roster: '/roster',
  skills: '/skills',
  squads: '/squads',
  traits: '/traits',
  typeChart: '/type-chart',
};

export function palmonSpeciesUrl(speciesKey) {
  return `/palmon/species/${speciesKey}`;
}

// Old top-level URLs we keep redirecting from. Add new aliases here as the
// site grows so bookmarks don't break.
export const LEGACY_REDIRECTS = [
  // Planner is unregistered for now (not ready for others); keep its state
  // and engine, just send the old URL home so bookmarks don't 404.
  { from: ROUTES.planner, to: ROUTES.home },
  { from: '/palmon', to: ROUTES.roster },
  { from: '/resources', to: ROUTES.inventoryResources },
  { from: '/speedups', to: ROUTES.inventorySpeedups },
];
