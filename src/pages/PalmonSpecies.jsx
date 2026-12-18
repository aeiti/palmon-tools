import { Link, useParams } from 'react-router-dom';
import {
  ElementBadge,
  EvolvedBadge,
  MythicalBadge,
  RarityBadge,
} from '../components/palmon/Badges.jsx';
import { ROUTES } from '../routes.js';
import { PALMON_SPECIES_BY_KEY } from '../lib/data/palmon.js';
import { PALMON_SKILLS } from '../lib/data/palmonSkills.js';
import { PALMON_SAMPLE_STATS } from '../lib/data/palmonStats.js';
import { speciesEvolvedName } from '../lib/palmon.js';
import {
  renderSkillEffect,
  skillEffectIsFullyKnown,
} from '../lib/palmonSkills.js';
import {
  formatPageTitle,
  useDocumentMeta,
} from '../hooks/useDocumentMeta.js';

export default function PalmonSpecies() {
  const { speciesKey } = useParams();
  const species = PALMON_SPECIES_BY_KEY[speciesKey];

  // Title and description need to be computed before the early-return
  // so the hook runs unconditionally regardless of which branch renders.
  const pageTitle = species
    ? formatPageTitle(species.name)
    : formatPageTitle('Palmon not found');
  const pageDescription = species
    ? `${species.name} — ${capitalize(species.element)} ${species.rarity} Palmon${species.mythical ? ' (mythical)' : ''}. Skills, ascension effects, and Lv 30 values.`
    : undefined;
  useDocumentMeta({ title: pageTitle, description: pageDescription });

  if (!species) {
    return (
      <article className="flex flex-col gap-4 text-fg/80">
        <h1 className="h-page">Palmon not found</h1>
        <p>
          No species matches <code className="text-fg">{speciesKey}</code>
          .{' '}
          <Link to={ROUTES.catalog} className="link-inline">
            Back to Catalog
          </Link>
          .
        </p>
      </article>
    );
  }

  const skills = PALMON_SKILLS[species.key] || [];
  const evolvedName = speciesEvolvedName(species.key);
  const sampleStats = PALMON_SAMPLE_STATS[species.key];

  return (
    <article className="flex flex-col gap-6 text-fg/80">
      <header className="flex flex-col gap-2">
        <Link to={ROUTES.catalog} className="link-inline text-sm">
          ← Catalog
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="h-page">{species.name}</h1>
          <ElementBadge element={species.element} />
          <RarityBadge rarity={species.rarity} />
          {species.mythical && <MythicalBadge />}
          {evolvedName && <EvolvedBadge name={evolvedName} />}
        </div>
      </header>

      {sampleStats && (
        <section className="flex flex-col gap-3">
          <h2 className="h-section">Sample stats</h2>
          <div className="panel">
            <div className="panel-body grid grid-cols-3 gap-3 px-3 py-3">
              <Stat label="Attack" value={sampleStats.attack} />
              <Stat label="Defense" value={sampleStats.defense} />
              <Stat label="HP" value={sampleStats.hp} />
            </div>
          </div>
          <p className="text-xs italic text-muted">
            One in-game reading at Lv {sampleStats.level}. Stats scale with level
            and star tier, so treat these as an illustrative sample, not a fixed
            value.
          </p>
        </section>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="h-section">Skills</h2>
        {skills.length === 0 ? (
          <p className="text-sm text-muted">
            No skill data for {species.name} yet.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {skills.map((skill, i) => (
              <SkillCard key={i} skill={skill} />
            ))}
          </div>
        )}
      </section>
    </article>
  );
}

function capitalize(s) {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

function Stat({ label, value }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] font-medium uppercase tracking-wide text-muted">
        {label}
      </span>
      <span className="text-sm font-semibold tabular-nums text-fg">
        {value.toLocaleString()}
      </span>
    </div>
  );
}

function SkillCard({ skill }) {
  return (
    <div className="panel">
      <div className="panel-header flex items-center justify-between px-3 py-2">
        <h3 className="text-sm font-semibold text-fg">{skill.name}</h3>
        <span className="text-[10px] uppercase tracking-wide text-muted">
          Lv 30
        </span>
      </div>
      <div className="panel-body flex flex-col gap-3 px-3 py-3">
        <p className="text-sm text-fg/80">
          {renderSkillEffect(skill, 30)}
          {!skillEffectIsFullyKnown(skill, 30) && (
            <span className="ml-2 text-xs italic text-muted">
              (L30 values pending)
            </span>
          )}
        </p>
        {skill.ascensionEffects.length > 0 && (
          <div>
            <h4 className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-muted">
              Skill Ascension Effects
            </h4>
            <ul className="flex flex-col gap-1 text-sm text-fg/80">
              {skill.ascensionEffects.map((eff, i) => (
                <li key={i} className="flex items-baseline gap-2">
                  <span
                    aria-label={`${i + 1} star${i === 0 ? '' : 's'}`}
                    className="text-amber-300 tabular-nums"
                  >
                    {'★'.repeat(i + 1)}
                  </span>
                  <span>{eff}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
