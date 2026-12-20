import { Fragment } from 'react';
import ToolPageHeader from '../components/ui/ToolPageHeader.jsx';
import { ElementBadge } from '../components/palmon/Badges.jsx';
import AuraTree from '../components/palmite/AuraTree.jsx';
import PalmiteGem from '../components/palmite/PalmiteGem.jsx';
import { GEM_CUT_LABELS } from '../lib/data/palmiteGems.js';
import {
  AURAS,
  CENTRAL_SKILL_ACTIVATION,
  COLOUR_BY_KEY,
  FUSION_RATIO,
  LEVEL_ROWS,
  PALMITE_COLOURS,
  PALMITE_LEVEL,
  PALMITE_LEVELS,
  PALMITE_META,
  RECYCLE,
  SLOT_ATTRIBUTES,
  SLOT_STAT_BY_COLOUR,
  SLOTS_BY_COLOUR,
  SLOTS_PER_AURA,
  SYSTEM_RULES,
} from '../lib/data/palmiteAuras.js';

const fmt = (n) => n.toLocaleString();

function GemDot({ colour, size = 14 }) {
  const meta = COLOUR_BY_KEY[colour];
  return (
    <span
      className="inline-block shrink-0 rounded-full ring-1 ring-black/40"
      style={{ width: size, height: size, backgroundColor: meta?.hex }}
      aria-hidden="true"
    />
  );
}

// One linked or central skill: flavour, effect, and the level→value ladder.
function SkillCard({ skill, levelLabel }) {
  const levels = Object.keys(skill.byLevel).map(Number);
  return (
    <li className="panel p-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h4 className="font-semibold text-fg">{skill.name}</h4>
        <span className="text-xs italic text-muted">{skill.flavour}</span>
      </div>
      <p className="mt-1 text-sm text-subtle">{skill.effect}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {levels.map((lvl) => (
          <span
            key={lvl}
            className="rounded bg-line px-2 py-0.5 text-xs tabular-nums text-fg/90"
          >
            {levelLabel} {lvl}:{' '}
            <span className="font-semibold">{skill.byLevel[lvl]}%</span>
          </span>
        ))}
      </div>
    </li>
  );
}

export default function PalmiteAuras() {
  return (
    <div className="flex flex-col gap-6">
      <ToolPageHeader
        title="Palmite Auras"
        subtitle="The Palmite Aura building: five gem colours across seven levels, four element Auras of 24 colour-locked slots each, and the linked + central effects they unlock. Fusion costs, level bonuses and every effect ladder."
      />

      {/* Overview */}
      <section className="flex flex-col gap-3">
        <div>
          <h2 className="h-section">How it works</h2>
          <p className="text-subtle">
            Introduced in {PALMITE_META.introducedSeason}. Three tabs —{' '}
            {PALMITE_META.tabs.join(', ')} — manage socketing, fusing and
            dismantling. The building door holds the four element Auras below,
            plus two padlocked positions with no shown unlock.
          </p>
        </div>
        <section className="panel">
          <ol className="panel-body list-decimal divide-y divide-line pl-5 marker:text-muted">
            {SYSTEM_RULES.map((rule, i) => (
              <li key={i} className="py-2 pl-1 text-sm text-subtle">
                {rule}
              </li>
            ))}
          </ol>
        </section>
      </section>

      {/* Colours + levels + fusion */}
      <section className="flex flex-col gap-3">
        <div>
          <h2 className="h-section">Palmites: colours, levels &amp; fusion</h2>
          <p className="text-subtle">
            Five colours, seven levels. Fuse {FUSION_RATIO} Palmites of one
            colour and level into one of the next level — so a Lvl-n gem costs{' '}
            {FUSION_RATIO}
            <sup>n−1</sup> Lvl-1 gems of its colour. Every colour costs the
            same. {RECYCLE.direction}
          </p>
        </div>

        <ul className="flex flex-wrap gap-2">
          {PALMITE_COLOURS.map((c) => (
            <li
              key={c.key}
              className="flex items-center gap-2 rounded-card border border-line bg-surface px-3 py-1.5 text-sm"
            >
              <GemDot colour={c.key} />
              <span className="font-medium text-fg">{c.label}</span>
            </li>
          ))}
        </ul>

        {/* Every gem: five colours × seven levels. The cut is set by level, the
            tint by colour — exactly as the in-game Fuse tray shows them. */}
        <section className="panel panel-body overflow-x-auto">
          <div className="grid min-w-[560px] grid-cols-[auto_repeat(7,1fr)] items-center gap-x-1 gap-y-1.5 text-center">
            <div aria-hidden="true" />
            {PALMITE_LEVELS.map((lvl) => (
              <div key={lvl} className="leading-tight">
                <div className="text-xs font-semibold text-subtle">Lv{lvl}</div>
                <div className="text-[10px] text-muted">
                  {GEM_CUT_LABELS[lvl]}
                  {lvl === 7 ? '*' : ''}
                </div>
              </div>
            ))}
            {PALMITE_COLOURS.map((c) => (
              <Fragment key={c.key}>
                <div className="pr-2 text-right text-xs font-medium text-fg">
                  {c.label}
                </div>
                {PALMITE_LEVELS.map((lvl) => (
                  <div key={lvl} className="flex items-center justify-center">
                    <PalmiteGem
                      level={lvl}
                      colour={c.key}
                      size={40}
                      title={`Level ${lvl} ${c.label} Palmite`}
                    />
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">
            * Level 7 cut is a best guess — no in-game capture yet.
          </p>
        </section>

        <section className="panel overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="px-3 py-2 font-medium">Level</th>
                <th className="px-3 py-2 text-right font-medium">
                  Attribute bonus
                </th>
                <th className="px-3 py-2 text-right font-medium">
                  Cost in Lvl-1 gems
                </th>
                <th className="px-3 py-2 text-right font-medium">
                  Gems of this level → Lvl 7
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {LEVEL_ROWS.map((r) => (
                <tr key={r.level}>
                  <td className="px-3 py-2 font-semibold text-fg">
                    Lvl {r.level}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-fg">
                    +{r.bonusPct}%
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-subtle">
                    {fmt(r.lvl1Cost)}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-subtle">
                    {r.directToMax == null ? '—' : fmt(r.directToMax)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <p className="text-xs text-muted">
          A full tree of 24 Lvl-7 gems is Palmite Level {PALMITE_LEVEL.max} (
          {SLOTS_PER_AURA} slots × 7).
        </p>
      </section>

      {/* Slots */}
      <section className="flex flex-col gap-3">
        <div>
          <h2 className="h-section">Slots &amp; attributes</h2>
          <p className="text-subtle">
            Each Aura has the same {SLOTS_PER_AURA} slots. A slot fixes both a
            gem colour and an attribute; the socketed gem&apos;s level sets the
            value. There are nine attributes in all — each of Attack, Defense
            and HP flat, plus the same three while attacking Camps and while
            defending your Camp. Every line names the Aura&apos;s element, e.g.
            &ldquo;Water Palmon&apos;s Attack&rdquo;.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="panel flex-1 p-3">
            <h3 className="mb-2 text-sm font-semibold text-fg">
              Colours &amp; their stat
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm">
              {SLOT_STAT_BY_COLOUR.map(({ colour, stat, kind }) => (
                <li key={colour} className="flex items-center gap-2">
                  <GemDot colour={colour} />
                  <span className="text-fg">{COLOUR_BY_KEY[colour]?.label}</span>
                  <span className="text-subtle">— {stat}</span>
                  <span className="ml-auto flex items-center gap-2 text-subtle">
                    <span className="text-xs text-muted">
                      {kind === 'flat' ? 'flat' : 'conditional'}
                    </span>
                    <span className="tabular-nums">×{SLOTS_BY_COLOUR[colour]}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted">
              Red, blue and green are always conditional; purple and amber carry
              the flat stats.
            </p>
          </div>
          <div className="panel flex-1 p-3">
            <h3 className="mb-2 text-sm font-semibold text-fg">
              The nine attributes
            </h3>
            <ul className="flex flex-col gap-2 text-sm">
              {SLOT_ATTRIBUTES.map((g) => (
                <li key={g.group}>
                  <div className="font-medium text-fg">{g.group}</div>
                  <div className="mt-0.5 flex flex-wrap gap-1.5">
                    {g.stats.map((s) => (
                      <span
                        key={s}
                        className="rounded bg-line px-2 py-0.5 text-xs text-fg/90"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="mt-0.5 text-xs text-muted">{g.note}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The four auras */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="h-section">The four Auras</h2>
          <p className="text-subtle">
            Each tree below shows its {SLOTS_PER_AURA} colour-locked slots in the
            in-game shape. The numbered nodes are the three linked effects; the
            ★ hexagon is the central active effect they power. Linked effects
            scale with the level every linked Palmite reaches; the central effect
            scales with the level every linked effect reaches. {CENTRAL_SKILL_ACTIVATION}
          </p>
        </div>

        {AURAS.map((aura) => (
          <article key={aura.key} className="panel p-4">
            <div className="mb-3 flex items-center gap-2">
              <h3 className="text-lg font-semibold text-fg">{aura.name}</h3>
              <ElementBadge element={aura.element} />
            </div>
            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="mx-auto w-full max-w-[300px] shrink-0 lg:mx-0">
                <AuraTree auraKey={aura.key} className="h-auto w-full" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div>
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
                    Linked effects
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {aura.linkedSkills.map((s) => (
                      <SkillCard
                        key={s.name}
                        skill={s}
                        levelLabel="Palmite Lvl"
                      />
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
                    Central effect
                  </h4>
                  <ul>
                    <SkillCard skill={aura.central} levelLabel="Linked Lvl" />
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <p className="text-xs text-muted">
        Source: {PALMITE_META.source}, plus in-game effect tooltips. Effect
        ladders and the central-effect duration are from the live Water, Fire,
        Earth and Electric trees.
      </p>
    </div>
  );
}
