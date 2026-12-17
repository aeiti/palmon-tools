import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ElementBadge, RarityBadge } from '../components/palmon/Badges.jsx';
import ToolPageHeader from '../components/ui/ToolPageHeader.jsx';
import { palmonSpeciesUrl } from '../routes.js';
import { ELEMENTS, PALMON_SPECIES, RARITIES } from '../lib/data/palmon.js';
import { PALMON_SKILLS } from '../lib/data/palmonSkills.js';
import {
  renderSkillEffect,
  skillEffectIsFullyKnown,
} from '../lib/palmonSkills.js';

// Pre-compute one searchable record per species that has skill data. The
// `haystack` folds every skill name and its Lv-30 effect text into one
// lowercased string so the search box can match a move name OR an effect
// phrase ("damage reduction", "max HP") without re-rendering templates on
// every keystroke.
const SKILL_INDEX = PALMON_SPECIES.map((species) => {
  const skills = PALMON_SKILLS[species.key] || [];
  const haystack = [
    species.name,
    ...skills.flatMap((s) => [s.name, renderSkillEffect(s, 30)]),
  ]
    .join(' ')
    .toLowerCase();
  return { species, skills, haystack };
}).filter((rec) => rec.skills.length > 0);

export default function Skills() {
  const [query, setQuery] = useState('');
  const [element, setElement] = useState('all');
  const [rarity, setRarity] = useState('all');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILL_INDEX.filter((rec) => {
      if (element !== 'all' && rec.species.element !== element) return false;
      if (rarity !== 'all' && rec.species.rarity !== rarity) return false;
      if (q && !rec.haystack.includes(q)) return false;
      return true;
    });
  }, [query, element, rarity]);

  return (
    <div className="flex flex-col gap-6">
      <ToolPageHeader
        title="Skills"
        subtitle="Browse every Palmon's skills and ascension effects. Values shown at Lv 30. Search by skill name or effect, and filter by element and rarity."
      />

      <section className="flex flex-col gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search skills or effects…"
          aria-label="Search skills or effects"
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
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="h-section">Palmon</h2>
          <span className="text-xs text-muted tabular-nums">
            {results.length} of {SKILL_INDEX.length}
          </span>
        </div>

        {results.length === 0 ? (
          <p className="text-sm text-muted">No Palmon match those filters.</p>
        ) : (
          <div className="grid items-start gap-4 sm:grid-cols-2">
            {results.map((rec) => (
              <SpeciesSkillsCard key={rec.species.key} record={rec} />
            ))}
          </div>
        )}
      </section>
    </div>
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

function SpeciesSkillsCard({ record }) {
  const { species, skills } = record;
  return (
    <section className="panel">
      <header className="panel-header flex items-center justify-between gap-2">
        <Link
          to={palmonSpeciesUrl(species.key)}
          className="link-inline text-sm font-semibold"
        >
          {species.name}
        </Link>
        <span className="flex items-center gap-1.5">
          <ElementBadge element={species.element} />
          <RarityBadge rarity={species.rarity} />
        </span>
      </header>
      <ul className="panel-body divide-y divide-line">
        {skills.map((skill, i) => (
          <li key={i} className="flex flex-col gap-0.5 px-3 py-2">
            <span className="text-sm font-semibold text-fg">{skill.name}</span>
            <span className="text-sm text-fg/80">
              {renderSkillEffect(skill, 30)}
              {!skillEffectIsFullyKnown(skill, 30) && (
                <span className="ml-1 text-xs italic text-muted">
                  (L30 values pending)
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
