import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ElementBadge,
  EvolvedBadge,
  MythicalBadge,
  RarityBadge,
} from '../components/palmon/Badges.jsx';
import ToolPageHeader from '../components/ui/ToolPageHeader.jsx';
import { useProfiles } from '../hooks/useProfiles.js';
import { palmonSpeciesUrl } from '../routes.js';
import { ELEMENTS, PALMON_SPECIES, RARITIES } from '../lib/data/palmon.js';
import { PALMON_SKILLS } from '../lib/data/palmonSkills.js';
import { speciesEvolvedName } from '../lib/palmon.js';

// One record per species, sorted by name. `skillCount` drives the "N skills"
// hint and lets us show which entries still have no catalog data.
const CATALOG = [...PALMON_SPECIES]
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((species) => ({
    species,
    evolvedName: speciesEvolvedName(species.key),
    skillCount: (PALMON_SKILLS[species.key] || []).length,
  }));

const COLLECTION_OPTIONS = [
  { key: 'collected', label: 'Collected' },
  { key: 'missing', label: 'Missing' },
];

export default function Catalog() {
  const { activeProfile, toggleCollectedSpecies } = useProfiles();
  const [query, setQuery] = useState('');
  const [element, setElement] = useState('all');
  const [rarity, setRarity] = useState('all');
  const [collection, setCollection] = useState('all');

  const collectedSet = useMemo(
    () => new Set(activeProfile?.collected || []),
    [activeProfile?.collected],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG.filter(({ species }) => {
      if (element !== 'all' && species.element !== element) return false;
      if (rarity !== 'all' && species.rarity !== rarity) return false;
      if (collection !== 'all') {
        const has = collectedSet.has(species.key);
        if (collection === 'collected' && !has) return false;
        if (collection === 'missing' && has) return false;
      }
      if (q && !species.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, element, rarity, collection, collectedSet]);

  const collectedCount = collectedSet.size;
  const total = CATALOG.length;
  const pct = total === 0 ? 0 : Math.round((collectedCount / total) * 100);

  return (
    <div className="flex flex-col gap-6">
      <ToolPageHeader
        title="Catalog"
        subtitle="Browse every Palmon in the game. Search by name, filter by element and rarity, and tick off the ones you've collected. Open any entry for its skills, evolution and details."
      />

      <section className="flex flex-col gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Palmon…"
          aria-label="Search Palmon by name"
          className="h-10 w-full rounded-md bg-surface px-3 text-sm text-fg ring-1 ring-line focus:outline-none focus:ring-2 focus:ring-accent"
        />

        <div className="flex flex-wrap items-center gap-2">
          <FilterGroup
            label="Element"
            value={element}
            onChange={setElement}
            options={ELEMENTS.map((el) => ({ key: el.key, label: el.label }))}
          />
          <FilterGroup
            label="Rarity"
            value={rarity}
            onChange={setRarity}
            options={RARITIES.map((r) => ({ key: r.key, label: r.label }))}
          />
          <FilterGroup
            label="Collection"
            value={collection}
            onChange={setCollection}
            options={COLLECTION_OPTIONS}
          />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="h-section">Palmon</h2>
          <span className="text-xs text-muted tabular-nums">
            {collectedCount} of {total} collected ({pct}%) · {results.length}{' '}
            shown
          </span>
        </div>

        {results.length === 0 ? (
          <p className="text-sm text-muted">No Palmon match those filters.</p>
        ) : (
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {results.map(({ species, evolvedName, skillCount }) => (
              <li key={species.key}>
                <Link
                  to={palmonSpeciesUrl(species.key)}
                  className="panel block h-full p-3 transition-colors hover:ring-accent/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-fg">
                      {species.name}
                    </span>
                    <span className="flex flex-wrap items-center justify-end gap-1.5">
                      <ElementBadge element={species.element} />
                      <RarityBadge rarity={species.rarity} />
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {species.mythical && <MythicalBadge />}
                    {evolvedName && <EvolvedBadge name={evolvedName} />}
                    <span className="text-xs text-muted">
                      {skillCount > 0
                        ? `${skillCount} skill${skillCount === 1 ? '' : 's'}`
                        : 'No skill data yet'}
                    </span>
                    <CollectToggle
                      collected={collectedSet.has(species.key)}
                      name={species.name}
                      onToggle={() => toggleCollectedSpecies(species.key)}
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

// A collected on/off pill that lives inside the card Link — the click is
// caught before it can navigate.
function CollectToggle({ collected, name, onToggle }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={collected}
      aria-label={
        collected ? `Mark ${name} as not collected` : `Mark ${name} as collected`
      }
      className={[
        'ml-auto rounded px-2 py-0.5 text-xs font-medium ring-1 transition-colors',
        collected
          ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/40'
          : 'text-muted ring-line hover:text-fg',
      ].join(' ')}
    >
      {collected ? '✓ Collected' : 'Collect'}
    </button>
  );
}

function FilterGroup({ label, value, onChange, options }) {
  const all = [{ key: 'all', label: 'All' }, ...options];
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center gap-1 rounded-md bg-surface p-1 ring-1 ring-line"
    >
      {all.map((opt) => {
        const active = opt.key === value;
        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => onChange(opt.key)}
            aria-pressed={active}
            className={[
              'rounded px-2 py-1 text-xs font-medium transition-colors',
              active
                ? 'bg-accent/15 text-fg ring-1 ring-accent/40'
                : 'text-muted hover:text-fg',
            ].join(' ')}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
