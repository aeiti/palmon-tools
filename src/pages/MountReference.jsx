import ToolPageHeader from '../components/ui/ToolPageHeader.jsx';
import {
  MAX_MOUNT_LEVEL_DISPLAY,
  MAX_MOUNT_SKILL_LEVEL,
  MOUNTS,
  MOUNT_SKILL_LEVEL_THRESHOLDS,
} from '../lib/data/mounts.js';
import { MOUNT_SKILLS } from '../lib/data/mountSkills.js';
import {
  renderSkillEffect,
  skillEffectIsFullyKnown,
} from '../lib/palmonSkills.js';

const SKILL_LEVELS = Array.from(
  { length: MAX_MOUNT_SKILL_LEVEL },
  (_, i) => i + 1,
);

export default function MountReference() {
  return (
    <div className="flex flex-col gap-6">
      <ToolPageHeader
        title="Mount Reference"
        subtitle={`Every mount that lives in the Stable and its skill effects at all ${MAX_MOUNT_SKILL_LEVEL} tiers. Skills unlock as the mount reaches level ${MOUNT_SKILL_LEVEL_THRESHOLDS.join(' / ')}.`}
      />

      <Progression />

      <section className="flex flex-col gap-3">
        <h2 className="h-section">Mounts</h2>
        <div className="grid items-start gap-4 sm:grid-cols-2">
          {MOUNTS.map((mount) => (
            <MountCard key={mount.key} mount={mount} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Progression() {
  return (
    <section className="panel">
      <header className="panel-header">
        <h2>Progression</h2>
      </header>
      <dl className="panel-body grid gap-3 px-3 py-3 sm:grid-cols-3">
        <Stat label="Max mount level" value={MAX_MOUNT_LEVEL_DISPLAY} />
        <Stat label="Max skill level" value={`Lv ${MAX_MOUNT_SKILL_LEVEL}`} />
        <Stat
          label="Skill unlock levels"
          value={MOUNT_SKILL_LEVEL_THRESHOLDS.join(' / ')}
        />
      </dl>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-xs uppercase tracking-wide text-muted">{label}</dt>
      <dd className="text-sm font-semibold tabular-nums text-fg">{value}</dd>
    </div>
  );
}

function MountCard({ mount }) {
  const skills = MOUNT_SKILLS[mount.key] || [];

  return (
    <section className="panel">
      <header className="panel-header">
        <h3>{mount.name}</h3>
      </header>
      <div className="panel-body flex flex-col gap-3 px-3 py-3">
        {skills.length === 0 ? (
          <p className="text-sm text-muted">
            No skill data captured for {mount.name} yet.
          </p>
        ) : (
          skills.map((skill) => <SkillBlock key={skill.name} skill={skill} />)
        )}
      </div>
    </section>
  );
}

function SkillBlock({ skill }) {
  return (
    <div className="rounded-md bg-surface px-3 py-2 ring-1 ring-line">
      <p className="text-sm font-semibold text-fg">{skill.name}</p>
      <ul className="mt-2 flex flex-col gap-1.5 text-sm">
        {SKILL_LEVELS.map((level) => (
          <li key={level} className="flex items-baseline gap-3 px-1 py-0.5">
            <span className="flex shrink-0 flex-col items-start">
              <span className="text-xs font-semibold uppercase tracking-wide tabular-nums text-fg/80">
                Lv {level}
              </span>
              <span className="text-[0.65rem] tabular-nums text-muted">
                mnt {MOUNT_SKILL_LEVEL_THRESHOLDS[level - 1]}
              </span>
            </span>
            <span className="text-fg/80">
              {renderSkillEffect(skill, level)}
              {!skillEffectIsFullyKnown(skill, level) && (
                <span className="ml-1 text-xs italic text-muted">
                  (values pending)
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
