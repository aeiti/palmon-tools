import { describe, expect, it } from 'vitest';
import {
  renderSkillEffect,
  skillEffectIsFullyKnown,
} from '../palmonSkills.js';

// A skill with two placeholders: one fully captured across levels, one
// with a gap at level 2 (null) and no entry at all for level 3.
const SKILL = {
  effectTemplate: 'Deals {dmg} damage and heals {heal}.',
  effectValues: {
    dmg: { 1: 100, 2: 200 },
    heal: { 1: 10, 2: null },
  },
};

const PASSIVE = { effectTemplate: 'Always-on buff, no scaling.' };

describe('renderSkillEffect', () => {
  it('returns "" when the skill is nullish', () => {
    expect(renderSkillEffect(null, 1)).toBe('');
    expect(renderSkillEffect(undefined, 1)).toBe('');
  });

  it('returns "" when the skill has no effectTemplate', () => {
    expect(renderSkillEffect({}, 1)).toBe('');
    expect(renderSkillEffect({ effectValues: { dmg: { 1: 5 } } }, 1)).toBe('');
  });

  it('substitutes every placeholder with its value at the level', () => {
    expect(renderSkillEffect(SKILL, 1)).toBe('Deals 100 damage and heals 10.');
  });

  it('stringifies numeric values', () => {
    expect(renderSkillEffect(SKILL, 2)).toContain('200');
  });

  it('renders a missing value as TBD', () => {
    // heal has no level-3 entry at all.
    expect(renderSkillEffect(SKILL, 3)).toBe(
      'Deals TBD damage and heals TBD.',
    );
  });

  it('renders an explicit null value as TBD', () => {
    // heal[2] is null — treated the same as missing.
    expect(renderSkillEffect(SKILL, 2)).toBe(
      'Deals 200 damage and heals TBD.',
    );
  });

  it('renders a template with no placeholders verbatim', () => {
    expect(renderSkillEffect(PASSIVE, 1)).toBe('Always-on buff, no scaling.');
  });

  it('renders every placeholder as TBD when effectValues is absent', () => {
    expect(renderSkillEffect({ effectTemplate: '{a}/{b}' }, 1)).toBe('TBD/TBD');
  });
});

describe('skillEffectIsFullyKnown', () => {
  it('returns false when the skill is nullish', () => {
    expect(skillEffectIsFullyKnown(null, 1)).toBe(false);
    expect(skillEffectIsFullyKnown(undefined, 1)).toBe(false);
  });

  it('returns false when the skill has no effectTemplate', () => {
    expect(skillEffectIsFullyKnown({}, 1)).toBe(false);
  });

  it('returns true for a template with no placeholders', () => {
    expect(skillEffectIsFullyKnown(PASSIVE, 1)).toBe(true);
  });

  it('returns true when every placeholder has a value at the level', () => {
    expect(skillEffectIsFullyKnown(SKILL, 1)).toBe(true);
  });

  it('returns false when a placeholder value is null at the level', () => {
    expect(skillEffectIsFullyKnown(SKILL, 2)).toBe(false);
  });

  it('returns false when a placeholder has no entry at the level', () => {
    expect(skillEffectIsFullyKnown(SKILL, 3)).toBe(false);
  });

  it('returns false when effectValues is absent', () => {
    expect(skillEffectIsFullyKnown({ effectTemplate: '{a}' }, 1)).toBe(false);
  });
});
