import { Link } from 'react-router-dom';
import { ElementBadge } from '../components/palmon/Badges.jsx';
import ToolPageHeader from '../components/ui/ToolPageHeader.jsx';
import { palmonSpeciesUrl } from '../routes.js';
import { ELEMENTS, PALMON_SPECIES_BY_KEY } from '../lib/data/palmon.js';
import { PALMON_EVOLUTIONS } from '../lib/data/palmonEvolutions.js';

// One chain per base species that evolves, grouped by element. The evolved
// form keeps the base's element, so the group header applies to both.
const CHAINS = Object.entries(PALMON_EVOLUTIONS)
  .map(([baseKey, { name }]) => {
    const base = PALMON_SPECIES_BY_KEY[baseKey];
    return base
      ? { baseKey, baseName: base.name, evolvedName: name, element: base.element }
      : null;
  })
  .filter(Boolean)
  .sort((a, b) => a.baseName.localeCompare(b.baseName));

const GROUPS = ELEMENTS.map((el) => ({
  element: el,
  chains: CHAINS.filter((c) => c.element === el.key),
})).filter((g) => g.chains.length > 0);

export default function Evolutions() {
  return (
    <div className="flex flex-col gap-6">
      <ToolPageHeader
        title="Evolutions"
        subtitle="Every Palmon that evolves and what it becomes, grouped by element. The evolved form is its own species — the base's four skills plus an evolution skill."
      />

      {GROUPS.map(({ element, chains }) => (
        <section key={element.key} className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="h-section flex items-center gap-2">
              <ElementBadge element={element.key} />
            </h2>
            <span className="text-xs text-muted tabular-nums">
              {chains.length}
            </span>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {chains.map((chain) => (
              <li key={chain.baseKey}>
                <Link
                  to={palmonSpeciesUrl(chain.baseKey)}
                  className="panel flex h-full items-center gap-2 p-3 transition-colors hover:ring-accent/40"
                >
                  <span className="text-sm font-semibold text-fg">
                    {chain.baseName}
                  </span>
                  <span className="text-muted" aria-label="evolves into">
                    →
                  </span>
                  <span className="text-sm font-semibold text-accent">
                    {chain.evolvedName}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
