// Palmite Aura reference data. Palmites are gems in five colours and seven
// levels; five of one colour and level fuse into one of the next level. The
// Palmite Aura building has four element Auras, each with 24 colour-locked
// slots, plus two still-locked door positions.
//
// Mirrored from palmon-data (data/economy/palmite.json) and extended with the
// full in-game skill tooltips captured 2026-12-19. Confirmed values come from
// the 2026-11-09 owner-verified guide sheet, the in-game Details panel, the
// slot popups and every Aura's skill tooltips.
//
// This is catalogue truth: no account state (socketed levels, inventory
// counts, one account's totals) is recorded here.

// The nine rules from the in-game "Details" (i) panel, verbatim.
export const SYSTEM_RULES = [
  'Palmites come in various colors and levels. Higher levels provide greater boosts.',
  'Fuse 5 Palmites of the same color and level to create 1 higher-level Palmite of the same color.',
  'Palmite Auras are divided by type. Each type has its own Palmite slots, and slots and attributes take effect independently.',
  'Each slot can only hold Palmites of the specified color.',
  'Once a Palmite is socketed, the attribute boosts in the corresponding slot take effect immediately. When the Palmite is removed, the boost no longer applies.',
  'A slot determines the attribute type, while the Palmite level determines the attribute value.',
  'Tap a slot to socket or replace a Palmite. Replaced Palmites will be returned to your inventory.',
  "Each type tracks the total level of all socketed Palmites to show that type's progression.",
  "Reaching certain conditions unlocks the corresponding type's Palmite skill. Palmite active skills only take effect in World Map battles.",
];

// Five gem colours. Only "Red Palmite" is printed in-game; the other four
// names are descriptive (the game shows the colour, not a word). `hex` is a
// display colour chosen to read like the in-game gem.
export const PALMITE_COLOURS = [
  { key: 'red', label: 'Red', hex: '#ef4a2f', official: true },
  { key: 'blue', label: 'Blue', hex: '#3b9af0', official: false },
  { key: 'green', label: 'Green', hex: '#37c23c', official: false },
  { key: 'amber', label: 'Amber', hex: '#f5a623', official: false },
  { key: 'purple', label: 'Purple', hex: '#c94fd4', official: false },
];

export const COLOUR_BY_KEY = Object.fromEntries(
  PALMITE_COLOURS.map((c) => [c.key, c]),
);

export const MAX_LEVEL = 7;
export const PALMITE_LEVELS = [1, 2, 3, 4, 5, 6, 7];

// Fusion: 5 of one colour+level make 1 of the next level. Every colour costs
// the same. `bonusPct` is the attribute boost a socketed Palmite of that level
// grants (added to the slot's attribute). `lvl1Cost` is how many Lvl-1
// Palmites of that colour it takes to build one, = 5^(n-1). `directToMax` is
// the cost in Palmites of that level to go straight to Lvl 7, = 5^(7-n).
export const FUSION_RATIO = 5;

export const LEVEL_ROWS = [
  { level: 1, bonusPct: 1, lvl1Cost: 1, directToMax: 15625 },
  { level: 2, bonusPct: 2, lvl1Cost: 5, directToMax: 3125 },
  { level: 3, bonusPct: 3, lvl1Cost: 25, directToMax: 625 },
  { level: 4, bonusPct: 6, lvl1Cost: 125, directToMax: 125 },
  { level: 5, bonusPct: 10, lvl1Cost: 625, directToMax: 25 },
  { level: 6, bonusPct: 20, lvl1Cost: 3125, directToMax: 5 },
  { level: 7, bonusPct: 30, lvl1Cost: 15625, directToMax: null },
];

export const BONUS_BY_LEVEL = Object.fromEntries(
  LEVEL_ROWS.map((r) => [r.level, r.bonusPct]),
);

// Recycle (Dismantle) turns a Palmite into the level below. The return
// quantity is not shown in-game, so it is left unrecorded.
export const RECYCLE = {
  direction: 'Dismantle a Palmite into the level below.',
  yield: null,
};

// Every Aura has the same 24-slot colour split.
export const SLOTS_BY_COLOUR = {
  purple: 6,
  amber: 6,
  red: 4,
  blue: 4,
  green: 4,
};
export const SLOTS_PER_AURA = 24;

// Each slot carries both a gem-colour requirement and a fixed attribute. The
// attribute is per-slot, not per-colour, but across a tree the colours line up
// with stats: red = Attack, blue = Defense, green = HP — all conditional ("while
// attacking Camps" / "while defending your Camp") — while purple and amber carry
// the three flat (always-on) stats. Every attribute line names the Aura's
// element, e.g. "Water Palmon's Attack". Read from the slot popups (2026-12-19).
export const SLOT_STAT_BY_COLOUR = [
  { colour: 'red', stat: 'Attack', kind: 'conditional' },
  { colour: 'blue', stat: 'Defense', kind: 'conditional' },
  { colour: 'green', stat: 'HP', kind: 'conditional' },
  { colour: 'purple', stat: 'Attack / Defense / HP', kind: 'flat' },
  { colour: 'amber', stat: 'Attack / Defense / HP', kind: 'flat' },
];

// The nine distinct slot attributes, grouped by condition. Each of the three
// stats (Attack, Defense, HP) appears flat and in both Camp conditions.
export const SLOT_ATTRIBUTES = [
  {
    group: 'Flat (always on)',
    note: 'The twelve purple + amber slots, split across the three stats.',
    stats: ['Attack', 'Defense', 'HP'],
  },
  {
    group: 'While attacking Camps',
    note: 'Red = Attack, blue = Defense, green = HP.',
    stats: ['Attack', 'Defense', 'HP'],
  },
  {
    group: 'While defending your Camp',
    note: 'Red = Attack, blue = Defense, green = HP.',
    stats: ['Attack', 'Defense', 'HP'],
  },
];

// Palmite Level = the sum of the levels of every Palmite socketed in an Aura;
// a full tree of Lvl-7 gems is 24 × 7 = 168.
export const PALMITE_LEVEL = {
  rule: "An Aura's Palmite Level is the total level of all Palmites socketed in that Aura. The higher it is, the stronger the effects it can activate.",
  max: SLOTS_PER_AURA * MAX_LEVEL,
};

// Every central (active) skill shares this activation line.
export const CENTRAL_SKILL_ACTIVATION =
  'Effect activates after using the skill and lasts 10 min. Palmite active skills only work in World Map battles.';

// The four element Auras, in door order. Each has three linked skills and one
// central (active) skill, all read from the in-game tooltips (2026-12-19).
//
// A linked skill's `byLevel` is keyed by the level every linked Palmite has
// reached (4–7). A central skill's `byLevel` is keyed by the level every
// linked skill has reached (2–4). `effect` is a template with an X the table
// fills in.
export const AURAS = [
  {
    key: 'water',
    element: 'water',
    name: 'Water Aura',
    linkedSkills: [
      {
        name: 'Tidal Dream',
        flavour: 'Dreams rise where tides surge and intertwine.',
        effect: 'Water Backliner Palmon Rage Skill damage +X%',
        byLevel: { 4: 10, 5: 15, 6: 30, 7: 50 },
      },
      {
        name: 'Relentless Surge',
        flavour: 'Witness the power of water amid the relentless surge.',
        effect: 'Water Palmon damage against Fire Palmon +X%',
        byLevel: { 4: 2, 5: 5, 6: 10, 7: 20 },
      },
      {
        name: 'Aqua Shelter',
        flavour: 'The flowing waters will shield us. We are safe now.',
        effect:
          "When a Water Palmon's HP drops below 30%, a Frontliner Palmon immediately gains a shield equal to X% of its Max HP",
        byLevel: { 4: 5, 5: 10, 6: 20, 7: 40 },
      },
    ],
    central: {
      name: 'Terminal Tide',
      flavour: 'The tides will cut and end all.',
      effect: 'Water Palmon damage +3% every 5s, up to X%',
      byLevel: { 2: 30, 3: 60, 4: 100 },
    },
  },
  {
    key: 'fire',
    element: 'fire',
    name: 'Fire Aura',
    linkedSkills: [
      {
        name: 'Solar Totem',
        flavour: 'A totem burning with unmatched heat!',
        effect:
          'Fire Backliner Palmon have an X% chance to apply an extra stack of Burn on attack',
        byLevel: { 4: 10, 5: 15, 6: 30, 7: 50 },
      },
      {
        name: 'Thunderburn Flame',
        flavour: 'Heat surges. Lightning twists in its wake.',
        effect: 'Fire Palmon damage against Earth Palmon +X%',
        byLevel: { 4: 2, 5: 5, 6: 10, 7: 20 },
      },
      {
        name: 'Scorched Earth',
        flavour: 'The flames burn so fiercely that even the land yields.',
        effect:
          "When a Fire Frontliner Palmon is attacked by an enemy with Burn, the enemy's damage is reduced by X%",
        byLevel: { 4: 3, 5: 6, 6: 9, 7: 15 },
      },
    ],
    central: {
      name: 'Undying Fire',
      flavour: 'Turn enemies into our fuel!',
      effect: 'Fire Final Damage +X%',
      byLevel: { 2: 20, 3: 40, 4: 60 },
    },
  },
  {
    key: 'earth',
    element: 'earth',
    name: 'Earth Aura',
    linkedSkills: [
      {
        name: 'Arc Ward',
        flavour: 'The stone stands firm and sparks die out.',
        effect: 'Earth Palmon damage against Electric Palmon +X%',
        byLevel: { 4: 2, 5: 5, 6: 10, 7: 20 },
      },
      {
        name: 'Fortress Tremor',
        flavour: 'Watch out. The earth is trembling…',
        effect:
          'When an Earth Palmon is defeated, Earth Backliner Palmon damage +X%',
        byLevel: { 4: 4, 5: 8, 6: 12, 7: 20 },
      },
      {
        name: 'Steadfast Core',
        flavour: 'No weight is too great for the heart of stone.',
        effect:
          'When any Palmon is defeated, Earth Frontliner Palmon Crit Damage Reduction +X%',
        byLevel: { 4: 2, 5: 4, 6: 6, 7: 10 },
      },
    ],
    central: {
      name: 'Reversal Prism',
      flavour:
        'A perfect prism forged from the power of earth, reversing the flow of power!',
      effect: "When an Earth Palmon's HP drops below 50%, it reflects X% of damage taken",
      byLevel: { 2: 20, 3: 40, 4: 60 },
    },
  },
  {
    key: 'electric',
    element: 'electric',
    name: 'Electric Aura',
    linkedSkills: [
      {
        name: 'Law of Lightning',
        flavour: 'This is how it was always meant to be.',
        effect:
          'Electric Backliner Palmon gain +X% Crit Rate and +X% Crit Damage every 10s, stacking up to 10 times',
        byLevel: { 4: 1, 5: 2, 6: 3, 7: 5 },
      },
      {
        name: 'Lightning Pursuit',
        flavour: 'You may stand behind others, but lightning still finds you.',
        effect: 'Electric Palmon damage against Water Palmon +X%',
        byLevel: { 4: 2, 5: 5, 6: 10, 7: 20 },
      },
      {
        name: 'Thunderfield Shift',
        flavour: 'All directions are altered.',
        effect:
          "When an Electric Frontliner Palmon's HP drops below 50%, each time it takes damage, the attacker's Attack is reduced by 2%, up to X%",
        byLevel: { 4: 4, 5: 6, 6: 8, 7: 12 },
      },
    ],
    central: {
      name: 'Immortal Thunder',
      flavour: 'As long as thunder roars, charging warriors refuse to die.',
      effect:
        'During battle, Electric Palmon convert lost HP into Attack at a 1:2 ratio, up to X% Attack',
      byLevel: { 2: 25, 3: 50, 4: 75 },
    },
  },
];

export const AURA_BY_KEY = Object.fromEntries(AURAS.map((a) => [a.key, a]));

// The two padlocked positions on the Aura door, besides the four elements.
// No label or unlock condition is shown.
export const LOCKED_DOOR_POSITIONS = 2;

export const PALMITE_META = {
  introducedSeason: "Season 3 — Conquest Season 'Desert Sovereignty'",
  tabs: ['Palmite', 'Fuse', 'Recycle'],
  source: 'palmon-data · data/economy/palmite.json',
};
