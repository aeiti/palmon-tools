// Per-palmon catalog of the four 1-30 skills.
//
// Keyed by base species key (see PALMON_SPECIES in palmon.js). Each value
// is an array of up to 4 skill entries, in the order the in-game UI presents
// them (top-left, top-right, lower-left, "Max"/right).
//
// Each skill stores an effect *template* with {placeholder} variables and a
// sparse map of per-level values for each variable. Levels are 1-30; entries
// fill in as screenshots come in. The renderer in src/lib/palmonSkills.js
// substitutes values at the requested level; missing values render as "TBD".

export const PALMON_SKILLS = {
  auktyke: [
    {
      name: 'Princely Peck',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 80, 2: 80.82 },
      },
      ascensionEffects: [
        'Damage +15%',
        'Damage +35%',
        'Damage +50%',
        'Damage +75%',
        'Damage +100%',
      ],
    },
    {
      name: 'Geyser Jet',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 224, 2: 227.86 },
      },
      ascensionEffects: [
        'Damage +15%',
        'Damage +35%',
        'Damage +50%',
        'Damage +75%',
        'Damage +100%',
      ],
    },
    {
      name: 'Frost Resist',
      effectTemplate: 'Gains +{hp}% max HP while in combat.',
      effectValues: {
        hp: { 1: 5, 2: 5.18 },
      },
      ascensionEffects: [
        'HP +1%',
        'HP +2%',
        'HP +3%',
        'HP +4%',
        'HP +5%',
      ],
    },
    {
      name: 'Remarkable',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 5 },
      },
      ascensionEffects: [],
    },
  ],
  axollium: [
    {
      name: 'Lacerating Leek',
      effectTemplate:
        'Flings a razor-sharp leaf, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 200, 2: 202.06 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Shallot Slam',
      effectTemplate:
        'Strikes the ground with its tail, creating a fissure that deals {damage}% damage to all enemies in its path. Targets lose 20% Accuracy for 3s.',
      effectValues: {
        damage: { 1: 618.45, 2: 629.09 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Dream Rush',
      effectTemplate:
        'Dreamium output speed +{speed}% when working in a Dreamium Siever.',
      effectValues: {
        speed: { 25: 46.56, 26: 47.25 },
      },
      ascensionEffects: [
        'Dreamium | Output Speed +5%',
        'Dreamium | Output Speed +10%',
        'Dreamium | Output Speed +15%',
        'Dreamium | Output Speed +20%',
        'Dreamium | Output Speed +30%',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  bruiseberry: [
    {
      name: 'Berry Bash',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 200, 2: 202.06 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Fruit Punch-Up',
      effectTemplate: 'Deals {damage}% damage to a nearby enemy.',
      effectValues: {
        damage: { 1: 1416.45, 2: 1440.85 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Fiery Warm-Up',
      effectTemplate:
        'Training speed +{speed}% when working in an Armigo Hut.',
      effectValues: {
        speed: { 20: 43.11, 21: 43.8 },
      },
      ascensionEffects: [
        'Armigo Training Speed +5%',
        'Armigo Training Speed +10%',
        'Armigo Training Speed +15%',
        'Armigo Training Speed +20%',
        'Armigo Training Speed +30%',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  abuzzinian: [
    {
      name: 'Electric Surge',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 147.9, 2: 149.96 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Nightstorm',
      effectTemplate:
        'Calls down 2 bolts of lightning, zapping the 2 enemies with the lowest HP for {damage}% damage.',
      effectValues: {
        damage: { 1: 1489.2, 2: 1514.94 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Phantom Step',
      effectTemplate: 'Gains +{evasion}% Evasion in combat.',
      effectValues: {
        evasion: { 1: 14, 2: 14.35 },
      },
      ascensionEffects: [
        'Evasion +2%',
        'Evasion +4%',
        'Evasion +6%',
        'Evasion +8%',
        'Evasion +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  battereina: [
    {
      name: 'Fulminous Strike',
      effectTemplate:
        'Unleashes a powerful current from the electropollen in its hand, dealing {damage}% damage to 2 random back-row enemies.',
      effectValues: {
        damage: { 1: 142.8, 2: 144.81 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Dynamic Discharge',
      effectTemplate:
        'Unleashes an immense energy surge from its electropollen, dealing {damage}% damage to 2 random back-row enemies.',
      effectValues: {
        damage: { 1: 949.96, 2: 966.28 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Bow to the Queen',
      effectTemplate: 'Allied Electric Palmon deal {damage}% more damage in combat.',
      effectValues: {
        damage: { 1: 8, 2: 8.26 },
      },
      ascensionEffects: [
        'Electric Palmon Final Damage +1.5%',
        'Electric Palmon Final Damage +3%',
        'Electric Palmon Final Damage +4.5%',
        'Electric Palmon Final Damage +6%',
        'Electric Palmon Final Damage +7.5%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  blazeal: [
    {
      name: 'Hyah!',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 170, 2: 172.35 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Huuuah!',
      effectTemplate:
        'Charges up and releases a large fireball, dealing {damage}% damage to all enemies in its path. Deals 1.5x damage to enemies that are already burning.',
      effectValues: {
        damage: { 1: 425, 2: 432.4 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Tempered Steel',
      effectTemplate: 'Gains +{attack}% Attack while in combat.',
      effectValues: {
        attack: { 1: 14, 2: 14.35 },
      },
      ascensionEffects: [
        'Attack +2%',
        'Attack +4%',
        'Attack +6%',
        'Attack +8%',
        'Attack +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  cerverdant: [
    {
      name: 'Force of Nature',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 200, 2: 202.06 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Verdant Grace',
      effectTemplate: 'Allied Earth Palmon gain +{attack}% Attack for 5s.',
      effectValues: {
        attack: { 1: 18, 2: 18.35 },
      },
      ascensionEffects: [
        'Earth Palmon Final Damage +2%',
        'Earth Palmon Final Damage +4%',
        'Earth Palmon Final Damage +6%',
        'Earth Palmon Final Damage +8%',
        'Earth Palmon Final Damage +10%',
      ],
    },
    {
      name: 'Verdant Bounty',
      effectTemplate: 'Wood output +{output}% when working a Logging job.',
      effectValues: {
        output: { 25: 46.56, 26: 47.25 },
      },
      ascensionEffects: [
        'Output +5%',
        'Output +10%',
        'Output +15%',
        'Output +20%',
        'Output +30%',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  barkplug: [
    {
      name: 'Maelstrom Bolt',
      effectTemplate:
        'Unleashes a chain of lightning that strikes up to 5 enemy targets, dealing {damage}% damage to each target.',
      effectValues: {
        damage: { 3: 47.2, 4: 47.84 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Overcharge',
      effectTemplate:
        'Leaps into the air and zaps a single enemy for {damage}% damage.',
      effectValues: {
        damage: { 3: 2071.78, 4: 2106.37 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Focused Surge',
      effectTemplate: 'Gains +{hp}% max HP in combat.',
      effectValues: {
        hp: { 2: 14.35, 3: 14.69 },
      },
      ascensionEffects: [
        'HP +2%',
        'HP +4%',
        'HP +6%',
        'HP +8%',
        'HP +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  baboom: [
    {
      name: 'Stifle',
      effectTemplate:
        'Swings a stick at a single enemy, dealing {damage}% damage.',
      effectValues: {
        damage: { 2: 115.5, 3: 117.08 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Power Strike',
      effectTemplate:
        'Launches a charged strike, dealing {damage}% damage to an enemy in melee range. Has a 100% chance to stun the enemy for 2s.',
      effectValues: {
        damage: { 2: 1130.93, 3: 1150.04 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Steel Smarts',
      effectTemplate:
        'Increases Lumber output by +{lumber}% for all Table Saws in Camp. Rage builds up {rage}% faster.',
      effectValues: {
        lumber: { 6: 25.52, 7: 28.63 },
        rage: { 6: 15.73, 7: 16.07 },
      },
      ascensionEffects: [
        'Rage Build-up +2%',
        'Rage Build-up +4%',
        'Rage Build-up +6%',
        'Rage Build-up +8%',
        '— TBD —',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  dolphriend: [
    {
      name: 'Smash',
      effectTemplate:
        'Delivers a powerful strike on an enemy target, dealing {damage}% damage.',
      effectValues: {
        damage: { 10: 278.91, 11: 282.39 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Rush Wave',
      effectTemplate:
        'Smashes violently into an enemy, dealing {damage}% damage, with a 70% chance to stun the enemy for 3s.',
      effectValues: {
        damage: { 11: 3508.79, 12: 3560.33 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Tidal Guard',
      effectTemplate: 'Gains +{hp}% max HP while in combat.',
      effectValues: {
        hp: { 20: 26.56, 21: 26.9 },
      },
      ascensionEffects: [
        'HP +2%',
        'HP +4%',
        'HP +6%',
        'HP +8%',
        'HP +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  embergeist: [
    {
      name: 'Ember Strike',
      effectTemplate:
        'Unleashes a charged strike, dealing {damage}% damage to a single enemy target.',
      effectValues: {
        damage: { 30: 629 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Inferno Ward',
      effectTemplate:
        'Wraps itself in a Flame Shield that absorbs {absorb}% of incoming damage for 5s. When the shield expires, it explodes, dealing {damage}% damage to all enemies.',
      effectValues: {
        absorb: { 30: 50 },
        damage: { 30: 2405 },
      },
      ascensionEffects: [
        'Shield Explosion Damage +30%',
        'Shield Damage Absorption +10%',
        'Shield Explosion Damage +120%',
        'Shield Damage Absorption +20%',
        'Shield Explosion Damage +270%',
      ],
    },
    {
      name: 'Roaring Rage',
      effectTemplate:
        'Each time this Palmon takes damage in battle, its Attack increases by {attack}% (stack up to 8 times).',
      effectValues: {
        attack: { 30: 5 },
      },
      ascensionEffects: [
        'Attack Bonus Stacks +1',
        'Attack Bonus Stacks +2',
        'Attack Bonus Stacks +3',
        'Attack Bonus Stacks +4',
        'Attack Bonus Stacks +5',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  emboa: [
    {
      name: 'Springboard Spike',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 80, 2: 80.82 },
      },
      ascensionEffects: [
        'Damage +15%',
        'Damage +35%',
        'Damage +50%',
        'Damage +75%',
        'Damage +100%',
      ],
    },
    {
      name: 'Heating Up',
      effectTemplate: 'Gains +{attack}% Attack for 7s.',
      effectValues: {
        attack: { 1: 20, 2: 20.69 },
      },
      ascensionEffects: [
        'Damage +5%',
        'Duration +1s',
        'Damage +10%',
        'Duration +1s',
        'Damage +20%',
      ],
    },
    {
      name: 'Thermal Recycling',
      effectTemplate: 'Steel output +{output}% when working a Smelting job.',
      effectValues: {
        output: { 1: 8, 2: 8.41 },
      },
      ascensionEffects: [
        'Output +3%',
        'Output +6%',
        'Output +9%',
        'Output +12%',
        'Output +15%',
      ],
    },
    {
      name: 'Remarkable',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 5 },
      },
      ascensionEffects: [],
    },
  ],
  escarffier: [
    {
      name: 'Châtiment Piment',
      effectTemplate:
        'Throws a (literally) flaming-hot pepper, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 566.1, 2: 573.91 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Bon Appétit',
      effectTemplate:
        'Bon appétit mes amis! Tosses a perfectly cooked hamburger to the allied Palmon with the highest Attack, boosting its Attack by {attack}% for 10s.',
      effectValues: {
        attack: { 1: 18, 2: 18.35 },
      },
      ascensionEffects: [
        'Attack +4%',
        'Attack +8%',
        'Attack +12%',
        'Attack +16%',
        '— TBD —',
      ],
    },
    {
      name: 'Rage Ignition',
      effectTemplate: 'Rage builds up {rate}% faster.',
      effectValues: {
        rate: { 1: 14, 2: 14.35 },
      },
      ascensionEffects: [
        'Rage Build-up +2%',
        'Rage Build-up +4%',
        'Rage Build-up +6%',
        'Rage Build-up +8%',
        'Rage Build-up +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  flouffant: [
    {
      name: 'Entangle',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 80, 2: 80.82 },
      },
      ascensionEffects: [
        'Damage +15%',
        'Damage +35%',
        'Damage +50%',
        'Damage +75%',
        'Damage +100%',
      ],
    },
    {
      name: 'Summon Thorns',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 320, 2: 325.51 },
      },
      ascensionEffects: [
        'Damage +15%',
        'Damage +35%',
        'Damage +50%',
        'Damage +75%',
        'Damage +100%',
      ],
    },
    {
      name: "Nature's Blessing",
      effectTemplate: 'Crop output +{output}% when working a Planting job.',
      effectValues: {
        output: { 1: 8, 2: 8.41 },
      },
      ascensionEffects: [
        'Output +3%',
        'Output +6%',
        'Output +9%',
        'Output +12%',
        'Output +15%',
      ],
    },
    {
      name: 'Remarkable',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 5 },
      },
      ascensionEffects: [],
    },
  ],
  fingenue: [
    {
      name: 'Spurt',
      effectTemplate:
        'Fires a water projectile, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 136, 2: 137.89 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Waterspout',
      effectTemplate:
        'Summons a swirling column of water, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 2580.6, 2: 2625.08 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: "Ocean's Favor",
      effectTemplate: 'Deals +{damage}% damage while in battle.',
      effectValues: {
        damage: { 1: 14, 2: 14.35 },
      },
      ascensionEffects: [
        'Final Damage +2%',
        'Final Damage +4%',
        'Final Damage +6%',
        'Final Damage +8%',
        'Final Damage +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  fulgairy: [
    {
      name: 'Thundercrack',
      effectTemplate:
        'Flings a lightning bolt at a single enemy, dealing {damage}% damage.',
      effectValues: {
        damage: { 1: 170, 2: 172.35 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Countervolt',
      effectTemplate:
        'Fills its body with electricity, gaining a Counterattack Shield that deals {damage}% damage to attackers. Triggers up to 5 times.',
      effectValues: {
        damage: { 1: 469.2, 2: 477.25 },
      },
      ascensionEffects: [
        'Counterattack Damage +30%',
        'Counterattack Damage +70%',
        'Counterattack Damage +120%',
        'Counterattack Damage +185%',
        'Counterattack Damage +270%',
      ],
    },
    {
      name: 'Thunderous Boon',
      effectTemplate:
        'Allied Electric Palmon take {damage}% less damage in combat.',
      effectValues: {
        damage: { 1: 8, 2: 8.26 },
      },
      ascensionEffects: [
        'Damage Reduction +1.5%',
        'Damage Reduction +3%',
        'Damage Reduction +4.5%',
        'Damage Reduction +6%',
        'Damage Reduction +7.5%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  glacewing: [
    {
      name: 'Icicle Barrage',
      effectTemplate:
        'Launches a series of icy spikes, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 30: 777 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Frostwing Blast',
      effectTemplate:
        'Unleashes a frost explosion, dealing {damage}% damage to nearby enemies, and inflicting Deep Freeze for 2s.',
      effectValues: {
        damage: { 30: 2497.5 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: "Dragon's Roar",
      effectTemplate: 'Rage builds up {rate}% faster.',
      effectValues: {
        rate: { 30: 25 },
      },
      ascensionEffects: [
        'Rage Build-up +2%',
        'Rage Build-up +4%',
        'Rage Build-up +6%',
        'Rage Build-up +8%',
        'Rage Build-up +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  ghillant: [
    {
      name: 'Blitz',
      effectTemplate:
        'Delivers a powerful strike to a nearby target, dealing {damage}% damage.',
      effectValues: {
        damage: { 1: 160.6, 2: 162.8 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Shadow Surge',
      effectTemplate:
        'Hits an enemy for {damage}% damage, and takes 20% of the damage meant for allies for the next 8s.',
      effectValues: {
        damage: { 1: 1850.2, 2: 1882.08 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: "Nature's Guard",
      effectTemplate:
        'Allied back-row Earth Palmon take {damage}% less damage in combat.',
      effectValues: {
        damage: { 1: 16, 2: 16.35 },
      },
      ascensionEffects: [
        'Damage Reduction +2%',
        'Damage Reduction +4%',
        'Damage Reduction +6%',
        'Damage Reduction +8%',
        'Damage Reduction +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  gnashley: [
    {
      name: 'Whiplash',
      effectTemplate:
        'Swings its mighty tail, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 15: 441.49, 16: 446.56 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Tail Flurry',
      effectTemplate:
        'Swings its mighty tail 3 times, dealing a total of {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 15: 4754.76, 16: 4820.88 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: "Ocean's Blessing",
      effectTemplate:
        'Allied Water Palmon take {damage}% less damage in combat.',
      effectValues: {
        damage: { 30: 20 },
      },
      ascensionEffects: [
        'Allied Water Palmon Damage Taken -1.5%',
        'Allied Water Palmon Damage Taken -3%',
        'Allied Water Palmon Damage Taken -4.5%',
        'Allied Water Palmon Damage Taken -6%',
        'Allied Water Palmon Damage Taken -7.5%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  graffitty: [
    {
      name: 'Paintball',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 80, 2: 80.82 },
      },
      ascensionEffects: [
        'Damage +15%',
        'Damage +35%',
        'Damage +50%',
        'Damage +75%',
        'Damage +100%',
      ],
    },
    {
      name: 'Splash of Color',
      effectTemplate:
        'A long-ranged attack that deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 320, 2: 325.51 },
      },
      ascensionEffects: [
        'Damage +15%',
        'Damage +35%',
        'Damage +50%',
        'Damage +75%',
        'Damage +100%',
      ],
    },
    {
      name: 'Deft Paws',
      effectTemplate: 'Ore output +{output}% when working a Mining job.',
      effectValues: {
        output: { 1: 8, 2: 8.41 },
      },
      ascensionEffects: [
        'Output +3%',
        'Output +6%',
        'Output +9%',
        'Output +12%',
        'Output +15%',
      ],
    },
    {
      name: 'Remarkable',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 5 },
      },
      ascensionEffects: [],
    },
  ],
  hexkit: [
    {
      name: 'Arcane Flame',
      effectTemplate:
        'Swings its staff to release blue flames, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 30: 584.6 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Infernal Grip',
      effectTemplate:
        'Hexkit summons a flame familiar, forming a massive hand that grabs enemies. Deals {damage}% damage to 4 random targets and applies a Searing Mark for 10s: Burn damage taken +50%, damage dealt -10%.',
      effectValues: {
        damage: { 30: 3378.1 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Blazing Surge',
      effectTemplate:
        'Gains {speed}% normal attack speed and increases allied Fire Palmon Attack by {attack}% while in combat.',
      effectValues: {
        speed: { 30: 20 },
        attack: { 30: 20 },
      },
      ascensionEffects: [
        'Increases normal attack speed by 2% and allied Fire Palmon Attack by 2%',
        'Increases normal attack speed by 4% and allied Fire Palmon Attack by 4%',
        'Increases normal attack speed by 6% and allied Fire Palmon Attack by 6%',
        'Increases normal attack speed by 8% and allied Fire Palmon Attack by 8%',
        'Increases normal attack speed by 10% and allied Fire Palmon Attack by 10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  hoofrit: [
    {
      name: 'Fiery Charge',
      effectTemplate: 'Rams a single enemy, dealing {damage}% damage.',
      effectValues: {
        damage: { 1: 260.1, 2: 263.69 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Blazing Volley',
      effectTemplate:
        "Deals {damage}% damage to all back-row enemies. If a target is already burning, they're also stunned for 2s.",
      effectValues: {
        damage: { 1: 884, 2: 899.25 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Blazing Crescendo',
      effectTemplate: 'Gains +{rate}% Crit Rate in combat.',
      effectValues: {
        rate: { 1: 14, 2: 14.35 },
      },
      ascensionEffects: [
        'Crit Rate +2%',
        'Crit Rate +4%',
        'Crit Rate +6%',
        'Crit Rate +8%',
        'Crit Rate +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  incineraptor: [
    {
      name: 'Heat Wave',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 250, 2: 252.58 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Flamewing Dive',
      effectTemplate:
        'Deals {damage}% damage to all enemies in a straight line.',
      effectValues: {
        damage: { 1: 625.3, 2: 636.03 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Eagle Eye',
      effectTemplate:
        "Incineraptor can always find where the treasure is hidden. Provides extra treasure (up to {extra} a day) when completing an Intel Quest. Incineraptor can burn 10 Incineraptor Plumes to generate 3 high-quality intel quests. You'll receive 1 Incineraptor Plume every {minutes} min.",
      effectValues: {
        extra: { 30: 42 },
        minutes: { 30: 67 },
      },
      ascensionEffects: [
        'Plume Output Time -10 min',
        'Owl-Eyed Chests +5',
        'Plume Output Time -20 min',
        '— TBD —',
        '— TBD —',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  kilohopp: [
    {
      name: 'Fluff Static',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 80, 2: 80.82 },
      },
      ascensionEffects: [
        'Damage +15%',
        'Damage +35%',
        'Damage +50%',
        'Damage +75%',
        'Damage +100%',
      ],
    },
    {
      name: 'Power Surge',
      effectTemplate: 'Deals {damage}% damage to all nearby enemies.',
      effectValues: {
        damage: { 1: 240, 2: 244.13 },
      },
      ascensionEffects: [
        'Damage +15%',
        'Damage +35%',
        'Damage +50%',
        'Damage +75%',
        'Damage +100%',
      ],
    },
    {
      name: 'Static Fluff',
      effectTemplate:
        'Electricity output +{output}% when working a Charging job.',
      effectValues: {
        output: { 1: 8, 2: 8.41 },
      },
      ascensionEffects: [
        'Output +3%',
        'Output +6%',
        'Output +9%',
        'Output +12%',
        'Output +15%',
      ],
    },
    {
      name: 'Remarkable',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 5 },
      },
      ascensionEffects: [],
    },
  ],
  kungpaw: [
    {
      name: 'Hydro Punch',
      effectTemplate:
        'Channels Qi to condense water flow onto the fist, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 248.6, 2: 252.04 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Tidal Vortex',
      effectTemplate:
        'Charges in place and releases Qi, dealing {damage}% damage to 3 random enemies. Each time Kungpaw is attacked for the next 5s, there is a 25% chance to ignore the damage.',
      effectValues: {
        damage: { 1: 965.8, 2: 982.44 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: "Shifu's Guidance",
      effectTemplate:
        'Whether deployed or not, back-row Palmon on your squad take {damage}% less Rage Skill damage for 12s once the battle starts.',
      effectValues: {
        damage: { 20: 14.42, 21: 14.68 },
      },
      ascensionEffects: [
        'Rage Skill Damage Taken -1.5%',
        'Duration Increase: 2s in total.',
        'Rage Skill Damage Taken -4.5%',
        'Duration Increase: 5s in total.',
        '— TBD —',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  lendanear: [
    {
      name: 'Heart Blitz',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 200, 2: 202.06 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Rejuvenate',
      effectTemplate:
        'Grants bonus to 1 random allied Palmon, reducing damage taken by {damage}%.',
      effectValues: {
        damage: { 1: 11, 2: 11.26 },
      },
      ascensionEffects: [
        'Damage Reduction +1.5%',
        'Damage Reduction +3%',
        'Damage Reduction +4.5%',
        'Damage Reduction +6%',
        'Damage Reduction +7.5%',
      ],
    },
    {
      name: 'Tender Care',
      effectTemplate:
        'The kind-hearted Lendanear possesses magical healing powers. Healing speed +{speed}% when working in a Hospital.',
      effectValues: {
        speed: { 25: 21.28, 26: 21.63 },
      },
      ascensionEffects: [
        'Armigo Healing Speed +2%',
        'Armigo Healing Speed +4%',
        'Armigo Healing Speed +6%',
        'Armigo Healing Speed +8%',
        '— TBD —',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  limudroid: [
    {
      name: 'Energy Ball',
      effectTemplate:
        'Throws an energy ball at a single enemy, dealing {damage}% damage.',
      effectValues: {
        damage: { 1: 176, 2: 178.45 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Ionic Rays',
      effectTemplate:
        'Fires three laser eyebeams, dealing {damage}% damage to all enemies.',
      effectValues: {
        damage: { 1: 759, 2: 772.07 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Whiz Kid',
      effectTemplate:
        "Limudroid's advanced digibrain grants you +{boost}% tech research speed. When researching a tech, reduces final research time by {reduction} min.",
      effectValues: {
        boost: { 20: 21.34, 21: 22.2 },
        reduction: { 20: 64, 21: 65 },
      },
      ascensionEffects: [
        'Time Reduction +5 min',
        'Time Reduction +10 min',
        'Time Reduction +15 min',
        'Time Reduction +30 min',
        '— TBD —',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  lucidina: [
    {
      name: 'Phantasm',
      effectTemplate:
        'Launches an orb of dream power, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 11: 250.36, 12: 253.4 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Torment',
      effectTemplate:
        'Pulls an enemy into a dream for 3s. When the dream shatters, deals {damage}% damage to that enemy (ignores Evasion and Invincibility).',
      effectValues: {
        damage: { 12: 3590.25, 13: 3642.26 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Dream Shadow',
      effectTemplate: 'Gains +{rate}% Crit Rate while in combat.',
      effectValues: {
        rate: { 15: 20.83, 16: 21.18 },
      },
      ascensionEffects: [
        'Crit Rate +2%',
        'Crit Rate +4%',
        'Crit Rate +6%',
        'Crit Rate +8%',
        'Crit Rate +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  magmolin: [
    {
      name: 'Claw',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 147.4, 2: 149.47 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Lava Shock',
      effectTemplate:
        'Slams the ground, causing volcanic spikes to hit 3 random enemies for {damage}% damage and burns them, dealing an extra {burn}% damage over 10s.',
      effectValues: {
        damage: { 1: 583, 2: 593.04 },
        burn: { 1: 1000, 2: 1027.6 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Tempered Steel',
      effectTemplate:
        'Increases Steel output by +{steel}% for all Furnaces in Camp. Allied Fire Palmon take {reduction}% less damage in combat.',
      effectValues: {
        steel: { 11: 41.04, 12: 44.14 },
        reduction: { 11: 12.09, 12: 12.35 },
      },
      ascensionEffects: [
        'Fire Palmon Damage Taken -1.5%',
        'Fire Palmon Damage Taken -3%',
        'Fire Palmon Damage Taken -4.5%',
        'Fire Palmon Damage Taken -6%',
        'Fire Palmon Damage Taken -7.5%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  mammolith: [
    {
      name: 'Trunk Slam',
      effectTemplate:
        'Swings its mighty trunk, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 30: 629 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Avalanche Charge',
      effectTemplate:
        'Charges towards the furthest enemy, dealing {damage}% damage to all enemies in its path and stunning them for 2s.',
      effectValues: {
        damage: { 30: 2405 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Runic Hide',
      effectTemplate:
        'Increases final damage and damage reduction by {buff}%. Each time Avalanche Charge is cast, gains an additional 10% Final Damage and Damage Reduction. This effect stacks up to 3 times.',
      effectValues: {
        buff: { 30: 20 },
      },
      ascensionEffects: [
        'Final Damage and Damage Reduction +1%',
        'Final Damage and Damage Reduction +2%',
        'Final Damage and Damage Reduction +3%',
        'Final Damage and Damage Reduction +4%',
        'Final Damage and Damage Reduction +5%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  mantleray: [
    {
      name: 'Lightning Bolt',
      effectTemplate:
        'Launches lightning bolts from a distance, dealing {damage}% damage to a random back-row enemy.',
      effectValues: {
        damage: { 5: 202.66, 6: 205.3 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Electric Burst',
      effectTemplate:
        'Fires 3 electric bombs randomly targeting enemies, each dealing {damage}% damage. (The bombs can target the same enemy).',
      effectValues: {
        damage: { 5: 915.9, 6: 930.67 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Stinging Spark',
      effectTemplate: 'Gains +{rate}% Crit Rate while in combat.',
      effectValues: {
        rate: { 4: 15.04, 5: 15.38 },
      },
      ascensionEffects: [
        'Crit Rate +2%',
        'Crit Rate +4%',
        'Crit Rate +6%',
        'Crit Rate +8%',
        'Crit Rate +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  maximito: [
    {
      name: 'Trunk Slam',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 200, 2: 202.06 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Elephantine Blessing',
      effectTemplate:
        'The allied Palmon with the lowest remaining HP takes -{damage}% damage for the next 5s.',
      effectValues: {
        damage: { 1: 11, 2: 11.26 },
      },
      ascensionEffects: [
        'Damage Reduction +1.5%',
        'Damage Reduction +3%',
        'Damage Reduction +4.5%',
        'Damage Reduction +6%',
        'Damage Reduction +7.5%',
      ],
    },
    {
      name: 'Big Little Builder',
      effectTemplate:
        'When constructing a building, total construction time is reduced by {time} min.',
      effectValues: {
        time: { 25: 49, 26: 50 },
      },
      ascensionEffects: [
        'Time Reduction +5 min',
        'Time Reduction +10 min',
        'Time Reduction +15 min',
        'Time Reduction +20 min',
        'Time Reduction +30 min',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  meowdame: [
    {
      name: 'Dream Orb',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 250, 2: 252.58 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Starlight Blessing',
      effectTemplate:
        'Grants a random allied Palmon a {damage}% bonus to damage dealt for 5s.',
      effectValues: {
        damage: { 1: 15, 2: 15.18 },
      },
      ascensionEffects: [
        'Damage +2%',
        'Damage +4%',
        'Damage +6%',
        'Damage +8%',
        'Damage +10%',
      ],
    },
    {
      name: 'Miracle-Maker',
      effectTemplate:
        'Meowdame has a penchant for making miracles happen. Increases Gold, Lumber, and Steel rewards by {bonus}% when it defeats a Bullymon or Bullyboss.',
      effectValues: {
        bonus: { 15: 51.7, 16: 53.25 },
      },
      ascensionEffects: [
        'Resource Bonus +5%',
        'Resource Bonus +10%',
        'Resource Bonus +15%',
        'Resource Bonus +20%',
        '— TBD —',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  ninjump: [
    {
      name: 'Flow Like a River',
      effectTemplate:
        'Slashes a single enemy multiple times with a ninjato, dealing a total of {damage}% damage.',
      effectValues: {
        damage: { 15: 529.77, 16: 535.88 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Strike Like a Waterfall',
      effectTemplate:
        'Hurls 3 shuriken, dealing {damage}% damage to all enemies in a fan.',
      effectValues: {
        damage: { 22: 1384.58, 23: 1402.08 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Crash Like the Waves',
      effectTemplate: 'Gains +{attack}% Attack while in combat.',
      effectValues: {
        attack: { 30: 30 },
      },
      ascensionEffects: [
        'Attack +2%',
        'Attack +4%',
        'Attack +6%',
        'Attack +8%',
        'Attack +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  oleana: [
    {
      name: 'Olive Barrage',
      effectTemplate:
        'Throws an olive, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 170, 2: 172.35 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Wreath Toss',
      effectTemplate:
        'Summons an olive wreath overhead. Throws multiple olives at the enemy front row, dealing {damage}% damage to each enemy.',
      effectValues: {
        damage: { 1: 853.4, 2: 868.13 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Leafy Hug',
      effectTemplate:
        'Increases the HP of all Palmon by {hp} (even when undeployed). Increases Hospital capacity by {capacity}.',
      effectValues: {
        hp: { 10: 377587, 11: 396207 },
        capacity: { 10: 1259, 11: 1321 },
      },
      ascensionEffects: [
        'All Palmon HP +60000',
        'All Palmon HP +150000',
        'All Palmon HP +300000',
        'All Palmon HP +540000',
        '— TBD —',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  pipistrigoi: [
    {
      name: 'Netherflame',
      effectTemplate:
        'Shoots a blue fireball, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 100, 2: 101.38 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Phantom Cyclone',
      effectTemplate:
        'Shoots a blue fire tornado, dealing {damage}% damage to all enemies.',
      effectValues: {
        damage: { 5: 301.32, 6: 306.14 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: "Nocturne's Focus",
      effectTemplate: 'Damage +{damage}% for Phantom Cyclone.',
      effectValues: {
        damage: { 5: 11.38, 6: 11.73 },
      },
      ascensionEffects: [
        'Damage +2% for Phantom Cyclone.',
        'Damage +4% for Phantom Cyclone.',
        'Damage +6% for Phantom Cyclone.',
        'Damage +8% for Phantom Cyclone.',
        'Damage +10% for Phantom Cyclone.',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  platyputz: [
    {
      name: 'I Got Just the Thing',
      effectTemplate:
        'Platyputz fishes out an assortment of treasures from its pouch and hucks them at a single enemy, dealing a total of {damage}% damage.',
      effectValues: {
        damage: { 5: 208.26, 6: 210.34 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Bubble Shield',
      effectTemplate:
        'Grants a shield equal to {shield}% of its max HP to the ally with the lowest HP for 6s.',
      effectValues: {
        shield: { 5: 18.54, 6: 18.8 },
      },
      ascensionEffects: [
        'Shield +5%',
        'Effect Duration → 5s',
        'Shield +10%',
        'Effect Duration → 6s',
        'Shield +15%',
      ],
    },
    {
      name: 'Blunt Sense',
      effectTemplate:
        "Platyputz's dull mind dulls the pain. It takes -{damage}% damage.",
      effectValues: {
        damage: { 13: 14.11, 14: 14.37 },
      },
      ascensionEffects: [
        'Damage Reduction +1.5%',
        'Damage Reduction +3%',
        'Damage Reduction +4.5%',
        'Damage Reduction +6%',
        'Damage Reduction +7.5%',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  plunderjaw: [
    {
      name: 'Hook Slash',
      effectTemplate:
        'Swings the pirate hook, dealing {damage}% damage to a single enemy and applying 2 stacks of Rupture Mark.',
      effectValues: {
        damage: { 15: 251.57, 16: 254.46 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Devouring Doom',
      effectTemplate:
        'Bursts from underground and bites a single enemy, dealing {damage}% damage and applying 3 stacks of Rupture Mark.',
      effectValues: {
        damage: { 15: 5346.31, 16: 5420.52 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: "Predator's Edge",
      effectTemplate:
        'Deals 10% more damage for each stack of Rupture Mark on the target (stacks up to 10 times). While in combat, increases Rage build-up by {rage}% and Crit Rate by {crit}%.',
      effectValues: {
        rage: { 20: 13.28, 21: 13.45 },
        crit: { 20: 13.28, 21: 13.45 },
      },
      ascensionEffects: [
        'Crit Rate +2%',
        'Rage Build-up +5%',
        'Crit Rate +5%',
        'Rage Build-up +10%',
        'Crit Rate +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  rootwarden: [
    {
      name: 'Energy Surge',
      effectTemplate:
        'Swings the Earthroot Staff, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 30: 584.6 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Rootbind',
      effectTemplate:
        'Summons up to 3 vines that entangle 3 random enemies, dealing {damage}% damage to each target, with a 70% chance to inflict Entangle for 3s.',
      effectValues: {
        damage: { 30: 2937.8 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Primal Sigil',
      effectTemplate:
        'Gains {accuracy}% Accuracy and {finalDamage}% Final Damage while in combat.',
      effectValues: {
        accuracy: { 30: 20 },
        finalDamage: { 30: 20 },
      },
      ascensionEffects: [
        'Accuracy +2%, Final Damage +2%',
        'Accuracy +4%, Final Damage +4%',
        'Accuracy +6%, Final Damage +6%',
        'Accuracy +8%, Final Damage +8%',
        'Accuracy +10%, Final Damage +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  rotorlotor: [
    {
      name: 'Charged Strike',
      effectTemplate:
        'Launches a lightning bolt, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 170, 2: 171.76 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Thunderstorm',
      effectTemplate:
        'Calls down a thunderstorm that deals {damage}% damage to 2 random targets. Has a 20% chance to paralyze targets for 2s.',
      effectValues: {
        damage: { 1: 803, 2: 816.91 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Tailwind Riches',
      effectTemplate: 'Gold output +{output}% when working in a Shop.',
      effectValues: {
        output: { 20: 38.11, 21: 38.8 },
      },
      ascensionEffects: [
        'Output +5%',
        'Output +10%',
        'Output +15%',
        'Output +20%',
        'Output +30%',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  salamantis: [
    {
      name: 'Fatal Flier',
      effectTemplate: 'Throws a dart, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 170, 2: 172.35 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Blade Vortex',
      effectTemplate:
        'Hurls 5 darts at 5 random enemies, dealing {damage}% damage to each.',
      effectValues: {
        damage: { 1: 584.8, 2: 594.9 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Predator Instincts',
      effectTemplate: 'Allied Earth Palmon deal {damage}% more damage in combat.',
      effectValues: {
        damage: { 1: 8, 2: 8.26 },
      },
      ascensionEffects: [
        'Earth Palmon Final Damage +1.5%',
        'Earth Palmon Final Damage +3%',
        'Earth Palmon Final Damage +4.5%',
        'Earth Palmon Final Damage +6%',
        'Earth Palmon Final Damage +7.5%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  revontulet: [
    {
      name: 'Foxfire',
      effectTemplate:
        'Unleashes a fireball from its flaming tail, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 170, 2: 172.35 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Burning Tails',
      effectTemplate:
        'Shoots 3 to 5 fireballs, each dealing {damage}% damage to an enemy and burns them, dealing an extra {burn}% damage over 10s.',
      effectValues: {
        damage: { 1: 484.33, 2: 492.66 },
        burn: { 1: 920, 2: 936.6 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Spectral Flames',
      effectTemplate: 'Allied Fire Palmon deal {damage}% more damage in combat.',
      effectValues: {
        damage: { 3: 8.52, 4: 8.78 },
      },
      ascensionEffects: [
        'Fire Palmon Final Damage +1.5%',
        'Fire Palmon Final Damage +3%',
        'Fire Palmon Final Damage +4.5%',
        'Fire Palmon Final Damage +6%',
        'Fire Palmon Final Damage +7.5%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  regalion: [
    {
      name: 'Fury of the Sea',
      effectTemplate:
        'Regalion fires a jet of water at a single enemy, dealing {damage}% damage.',
      effectValues: {
        damage: { 6: 423.36, 7: 428.83 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Surging Tides',
      effectTemplate:
        'Regalion summons a surging sea, dealing {damage}% damage to all enemies.',
      effectValues: {
        damage: { 12: 1311.73, 13: 1330.75 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'King of the Waves',
      effectTemplate: 'Allied Water Palmon deal {damage}% more damage in combat.',
      effectValues: {
        damage: { 30: 20 },
      },
      ascensionEffects: [
        'Water Palmon Final Damage +1.5%',
        'Water Palmon Final Damage +3%',
        'Water Palmon Final Damage +4.5%',
        'Water Palmon Final Damage +6%',
        'Water Palmon Final Damage +7.5%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  squeezel: [
    {
      name: 'Water Spray',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 200, 2: 202.06 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Aqua Cannon',
      effectTemplate:
        'Attacks a single enemy 3 times in a row, dealing a total of {damage}% damage.',
      effectValues: {
        damage: { 1: 1416.45, 2: 1440.85 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Water Surge',
      effectTemplate:
        'Aqua Cannon Boost: Increases damage by {damage}%.',
      effectValues: {
        damage: { 1: 20, 2: 21.36 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  statchew: [
    {
      name: 'Gnash',
      effectTemplate: 'Bites a nearby enemy, dealing {damage}% damage.',
      effectValues: {
        damage: { 1: 370, 2: 375.11 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Protective Roar',
      effectTemplate:
        'Lets out a terrifying roar, dealing {damage}% damage to all enemies and reducing their damage dealt by 30% for 5s.',
      effectValues: {
        damage: { 1: 828.8, 2: 842.98 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Sentinel',
      effectTemplate:
        'Allied front-row Palmon take {damage}% less damage while in combat.',
      effectValues: {
        damage: { 1: 12.5, 2: 12.76 },
      },
      ascensionEffects: [
        'Damage Reduction +1.5%',
        'Damage Reduction +3%',
        'Damage Reduction +4.5%',
        'Damage Reduction +6%',
        'Damage Reduction +7.5%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  snowkami: [
    {
      name: 'Frostclaw',
      effectTemplate:
        'Bites a single enemy multiple times, dealing a total of {damage}% damage.',
      effectValues: {
        damage: { 1: 200, 2: 202.06 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Glacial Howl',
      effectTemplate:
        'Snowkami unleashes the wrath of winter, dealing {damage}% damage to a single enemy. Has a 70% chance to Freeze the target for 2.5s.',
      effectValues: {
        damage: { 1: 1416.45, 2: 1440.85 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Wolfy Will',
      effectTemplate: 'Gains +{attack}% Attack while in combat.',
      effectValues: {
        attack: { 1: 11, 2: 11.26 },
      },
      ascensionEffects: [
        'Attack +1.5%',
        'Attack +3%',
        'Attack +4.5%',
        'Attack +6%',
        'Attack +7.5%',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  spinchilla: [
    {
      name: 'Woozy Wallop',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 80, 2: 80.82 },
      },
      ascensionEffects: [
        'Damage +15%',
        'Damage +35%',
        'Damage +50%',
        'Damage +75%',
        'Damage +100%',
      ],
    },
    {
      name: 'Whirling Leaves',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 320, 2: 325.51 },
      },
      ascensionEffects: [
        'Damage +15%',
        'Damage +35%',
        'Damage +50%',
        'Damage +75%',
        'Damage +100%',
      ],
    },
    {
      name: 'Lucky Klutz',
      effectTemplate: 'Ore output +{output}% when working a Mining job.',
      effectValues: {
        output: { 1: 8, 2: 8.41 },
      },
      ascensionEffects: [
        'Output +3%',
        'Output +6%',
        'Output +9%',
        'Output +12%',
        'Output +15%',
      ],
    },
    {
      name: 'Remarkable',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 5 },
      },
      ascensionEffects: [],
    },
  ],
  spookaboo: [
    {
      name: 'Candleflame Orb',
      effectTemplate:
        'Launches a ghostly fireball, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 248.6, 2: 252.04 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: "Jack-o'-Smash",
      effectTemplate:
        'Drops a pumpkin lantern from above, dealing {damage}% damage to 3 random enemies.',
      effectValues: {
        damage: { 1: 930.6, 2: 946.71 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Ghostly Power',
      effectTemplate:
        'Increases the Attack of all Palmon by {attack} (even when undeployed). Increases Armigo Hut capacity by {capacity}.',
      effectValues: {
        attack: { 20: 2380, 21: 2442 },
        capacity: { 20: 4794, 21: 4914 },
      },
      ascensionEffects: [
        'All Palmon Attack +200',
        'All Palmon Attack +500',
        'All Palmon Attack +1000',
        'All Palmon Attack +1800',
        '— TBD —',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  surveilynx: [
    {
      name: 'Snap Shot',
      effectTemplate:
        'A long-ranged attack that deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 90.1, 2: 91.35 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Shadow Step',
      effectTemplate:
        'Surveilynx teleports to 3 nearby spots, dealing {damage}% damage to all enemies in a fan.',
      effectValues: {
        damage: { 1: 673.2, 2: 684.82 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Tactical Drills',
      effectTemplate:
        'Surveilynx can Quick Train up to {trainCount} Armigo per day. Your Armigo gain +{attack}% Attack when defending your Camp.',
      effectValues: {
        trainCount: { 7: 425, 8: 450 },
        attack: { 7: 10.04, 8: 10.21 },
      },
      ascensionEffects: [
        'Armigo Attack +2%',
        'Armigo Attack +4%',
        'Armigo Attack +6%',
        'Armigo Attack +8%',
        '— TBD —',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  terrastudo: [
    {
      name: 'Headbutt',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 200, 2: 202.06 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Tectonic Spin',
      effectTemplate:
        'Turns into a rapidly-spinning pinball of death, dealing {damage}% damage to all nearby enemy targets.',
      effectValues: {
        damage: { 1: 481.65, 2: 489.92 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Drill Shell',
      effectTemplate: 'Ore output +{output}% when working a Mining job.',
      effectValues: {
        output: { 25: 46.56, 26: 47.25 },
      },
      ascensionEffects: [
        'Output +5%',
        'Output +10%',
        'Output +15%',
        'Output +20%',
        'Output +30%',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  thunderclawd: [
    {
      name: 'Thunderstrike',
      effectTemplate:
        'Deals {damage}% damage to the closest enemy target and all enemies near it.',
      effectValues: {
        damage: { 1: 93, 2: 93.96 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Dark Cloud',
      effectTemplate:
        'Rises up in the air and unleashes a thunderstorm, striking 4 random enemies for {damage}% damage.',
      effectValues: {
        damage: { 1: 712.5, 2: 724.82 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Ionized',
      effectTemplate: 'Electricity output +{output}% when working a Charging job.',
      effectValues: {
        output: { 20: 43.11, 21: 43.8 },
      },
      ascensionEffects: [
        'Output +5%',
        'Output +10%',
        'Output +15%',
        'Output +20%',
        'Output +30%',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  thundertooth: [
    {
      name: 'Storm Claws',
      effectTemplate:
        'Slashes twice with its claws, dealing a total of {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 30: 629 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Phantom Blitz',
      effectTemplate:
        'Unleashes a barrage of 12 strikes against random enemies, each dealing {damage}% damage. Thundertooth is Invincible during this time. Each strike has a 50% chance of targeting the enemy with the highest Attack.',
      effectValues: {
        damage: { 30: 815.85 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Charged Bolt',
      effectTemplate:
        'Increases normal attack speed by {speed}%, and gains +15% HP while in combat.',
      effectValues: {
        speed: { 30: 30 },
      },
      ascensionEffects: [
        'Normal Attack Speed +3%',
        'Normal Attack Speed +6%',
        'Normal Attack Speed +9%',
        'Normal Attack Speed +12%',
        'Normal Attack Speed +15%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  voltbolt: [
    {
      name: 'Quick Kick',
      effectTemplate:
        'Gives a single enemy a swift kick, dealing {damage}% damage.',
      effectValues: {
        damage: { 1: 160, 2: 161.64 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Tempest Dive',
      effectTemplate:
        'Quickly leaps into the air and dives back down, charged with electricity. Deals {damage}% damage to targets in range, with a 20% chance to stun them for 1.5s.',
      effectValues: {
        damage: { 1: 481.65, 2: 489.92 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Quick Study',
      effectTemplate:
        'When researching a tech, reduces final research time by {time} min.',
      effectValues: {
        time: { 25: 49, 26: 50 },
      },
      ascensionEffects: [
        'Time Reduction +5 min',
        'Time Reduction +10 min',
        'Time Reduction +15 min',
        'Time Reduction +20 min',
        'Time Reduction +30 min',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  vulcanid: [
    {
      name: 'Blazing Bite',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 200, 2: 202.06 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Trial By Fire',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 1416.45, 2: 1440.85 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Hot Diggity Dog',
      effectTemplate: 'Steel output +{output}% when working a Smelting job.',
      effectValues: {
        output: { 25: 46.56, 26: 47.25 },
      },
      ascensionEffects: [
        'Output +5%',
        'Output +10%',
        'Output +15%',
        'Output +20%',
        'Output +30%',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  woozard: [
    {
      name: 'Shroomshot',
      effectTemplate:
        'Fires a toxic spore, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 1: 104, 2: 105.45 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Fungiburst',
      effectTemplate:
        'Fires 6 shrooms at the enemy with the highest Attack, dealing {damage}% total damage and reducing their Attack by 35% for 10s.',
      effectValues: {
        damage: { 1: 720.2, 2: 732.63 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Dragonesque',
      effectTemplate: 'Deals +{damage}% damage while in battle.',
      effectValues: {
        damage: { 1: 12, 2: 12.35 },
      },
      ascensionEffects: [
        'Final Damage +2%',
        'Final Damage +4%',
        'Final Damage +6%',
        'Final Damage +8%',
        'Final Damage +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  wyvierno: [
    {
      name: 'Fireball',
      effectTemplate:
        'Shoots a fireball at a single enemy, dealing {damage}% damage.',
      effectValues: {
        damage: { 1: 170, 2: 171.76 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Damage +45%',
        'Damage +70%',
        'Damage +100%',
        'Damage +150%',
      ],
    },
    {
      name: 'Scorching Sweep',
      effectTemplate:
        'Deals {damage}% damage to all enemies in a fan and burns them, dealing 40% damage per second for 4s.',
      effectValues: {
        damage: { 1: 433.5, 2: 441 },
      },
      ascensionEffects: [
        'Damage +20%',
        'Burn Damage +100%',
        'Damage +50%',
        'Burned Duration → 7s',
        '— TBD —',
      ],
    },
    {
      name: 'Fiery Heart',
      effectTemplate:
        'Temperite output speed +{speed}% when working in an Alchemy Lab.',
      effectValues: {
        speed: { 14: 33.97, 15: 34.66 },
      },
      ascensionEffects: [
        'Temperite Output Speed +5%',
        'Temperite Output Speed +10%',
        'Temperite Output Speed +15%',
        'Temperite Output Speed +20%',
        'Temperite Output Speed +30%',
      ],
    },
    {
      name: 'Sturdy',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 10 },
      },
      ascensionEffects: [],
    },
  ],
  zapantis: [
    {
      name: 'Storm Scythe',
      effectTemplate:
        'Swings its claws, dealing {damage}% damage to front-row enemies.',
      effectValues: {
        damage: { 30: 466.2 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Lightning Leap',
      effectTemplate:
        'Leaps to the enemy back-row, dealing {damage}% damage to all back-row enemies, with a 70% chance to paralyze them for 3s (preventing them from casting Rage Skills).',
      effectValues: {
        damage: { 30: 4373.4 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'High-Voltage Speed',
      effectTemplate:
        'Increases Evasion by {evasion}% and reduces damage allied Electric Palmon take by {reduction}% while in combat.',
      effectValues: {
        evasion: { 30: 20 },
        reduction: { 30: 20 },
      },
      ascensionEffects: [
        'Evasion +2%, Damage Reduction +2%',
        'Evasion +4%, Damage Reduction +4%',
        'Evasion +6%, Damage Reduction +6%',
        'Evasion +8%, Damage Reduction +8%',
        'Evasion +10%, Damage Reduction +10%',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  rapheni: [
    {
      name: 'Blazing Sweep',
      effectTemplate: 'Lashes out with blazing feathers, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 30: 584.6 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Radiant Charge',
      effectTemplate: 'Charges through enemy lines as a blazing flame, targeting the farthest enemy. Deals {damage}% damage to all enemies in the path. Knocks them back and stuns them for 2s. For the next 8s, takes 30% of damage dealt to allies. Also grants a shield equal to 20% of max HP for 5s.',
      effectValues: {
        damage: { 30: 2797.2 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Rebirth from Ashes',
      effectTemplate: 'The sun never fades. When defeated in battle, transforms into a molten egg. If the battle isn\'t over in 3 seconds, revives at full HP, dealing 1500% damage to all enemies and stunning them for 2.5 seconds. (Once per battle.)',
      effectValues: {},
      ascensionEffects: [
        'Damage dealt to enemies after revival +150%.',
        'Damage dealt to enemies after revival +300%.',
        'Damage dealt to enemies after revival +450%.',
        'Damage dealt to enemies after revival +600%.',
        'Damage dealt to enemies after revival +750%.',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  scorphelia: [
    {
      name: 'Rending Sandstorm',
      effectTemplate: 'Calls upon the power of sand and stone, dealing {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 30: 555 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Desert Judgment',
      effectTemplate: 'Burrows underground, rapidly emerging to strike the 2 enemies with the highest Attack, dealing {damage}% damage with its venomous stinger. Triggers a toxin explosion meanwhile, dealing 1500% damage to all enemies.',
      effectValues: {
        damage: { 30: 4506.6 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Sandstorm Dance',
      effectTemplate: 'Dances with the raging sands! Each Rage Skill cast during battle increases all allied Earth Palmon\'s Final Attack by 15%, stacking up to 3 times.',
      effectValues: {},
      ascensionEffects: [
        'Each Rage Skill cast increases Final Attack by 1%.',
        'Each Rage Skill cast increases Final Attack by 2%.',
        'Each Rage Skill cast increases Final Attack by 3%.',
        'Each Rage Skill cast increases Final Attack by 4%.',
        'Each Rage Skill cast increases Final Attack by 5%.',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  gryndarr: [
    {
      name: 'Lightning Shot',
      effectTemplate: 'Fires a ranged electric attack, dealing {damage}% damage to a single enemy target.',
      effectValues: {
        damage: { 30: 466.2 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Thunderous Wings',
      effectTemplate: 'Flaps its wings to summon thunder and unleash chain lightning, striking up to 5 enemies. The first target takes {damage}% damage, and each subsequent target receives 80% of the previous target\'s damage modifier.',
      effectValues: {
        damage: { 30: 4943.2 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Lightning Feather Mark',
      effectTemplate: 'Rage builds up 20% faster and all allied Electric Palmon\'s Crit Rate increases by 10% while in combat.',
      effectValues: {},
      ascensionEffects: [
        'Rage builds up +2%, Electric Palmon\'s Crit Rate +1%.',
        'Rage builds up +4%, Electric Palmon\'s Crit Rate +2%.',
        'Rage builds up +6%, Electric Palmon\'s Crit Rate +3%.',
        'Rage builds up +8%, Electric Palmon\'s Crit Rate +4%.',
        'Rage builds up +10%, Electric Palmon\'s Crit Rate +5%.',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  dialuna: [
    {
      name: 'Radiant Crystal',
      effectTemplate: 'Launches a star blade at a single enemy target, dealing {damage}% damage.',
      effectValues: {
        damage: { 30: 414.4 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Prism Spike',
      effectTemplate: 'Summons a diamond from underground that strikes all enemies in a circular area, dealing {damage}% damage.',
      effectValues: {
        damage: { 30: 2079.4 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Radiant Inspiration',
      effectTemplate: 'Increases all Palmon Defense by 30% in Camp attack battles on the World Map. (Takes effect without deploying.) Desert building level cap +10.',
      effectValues: {},
      ascensionEffects: [
        'Desert building level cap +2',
        'Desert building level cap +4',
        'Desert building level cap +6',
        'Desert building level cap +8',
        'Desert building level cap +10',
      ],
    },
    {
      name: 'Earth\'s Authority',
      effectTemplate: 'Number of claimable territories in Desert Wonderland +3.',
      effectValues: {},
      ascensionEffects: [],
    },
  ],
  sylphira: [
    {
      name: 'Vortex Impact',
      effectTemplate: 'Launch a water orb to deal {damage}% damage to all enemies in the front row.',
      effectValues: {
        damage: { 30: 703 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Sylphira\'s Ebb',
      effectTemplate: 'Leap like a fish over the dragon gate, launching a school of fish to deal {damage}% damage to all enemies in the front row, with an additional 25% damage to the target with the highest HP among them.',
      effectValues: {
        damage: { 30: 5394.6 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Riptide Rage',
      effectTemplate: 'When allied Water Palmon\'s HP drops below 50% during battle, its final damage increases by 30%.',
      effectValues: {},
      ascensionEffects: [
        'Water Palmon Final Damage +2%.',
        'Water Palmon Final Damage +4%.',
        'Water Palmon Final Damage +6%.',
        'Water Palmon Final Damage +8%.',
        'Water Palmon Final Damage +10%.',
      ],
    },
    {
      name: 'Promising',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 20 },
      },
      ascensionEffects: [],
    },
  ],
  cinderroar: [
    {
      name: 'Crimson Mane Rend',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 30: 932.4 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Earthshaking Flame Vortex',
      effectTemplate: 'Summons a Flame Vortex, dealing {damage}% damage to back-row enemies. Enemies hit become burned, taking a total of 3,000% damage over 10s. After casting Rage Skill, reduces damage taken from burned targets by 20% for 10s.',
      effectValues: {
        damage: { 30: 2904.5 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Undying Stone Body',
      effectTemplate: 'Gains +{hp}% max HP while in combat.',
      effectValues: {
        hp: { 30: 50 },
      },
      ascensionEffects: [
        'HP +4%',
        'HP +8%',
        'HP +12%',
        'HP +16%',
        'HP +20%',
      ],
    },
    {
      name: 'Chosen Descendants',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 30 },
      },
      ascensionEffects: [],
    },
    {
      name: 'Ember Stifle',
      effectTemplate: 'Enemies hit by Earthshaking Flame Vortex deal 10% less damage for 10s.',
      effectValues: {},
      ascensionEffects: [],
    },
    {
      name: 'Lion\'s Flaming Heart',
      effectTemplate: 'In combat, allied back-row Fire Palmon take 10% less damage from Water Palmon. Increases own Attack by 30%.',
      effectValues: {},
      ascensionEffects: [],
    },
  ],
  verdantor: [
    {
      name: 'Giant Wolf Pounce',
      effectTemplate: 'Attacks front-row enemies, dealing {damage}% damage.',
      effectValues: {
        damage: { 30: 728.9 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Azure Jade Shock',
      effectTemplate: 'Activates Magatama Power, dealing {damage}% damage to all enemies. Enemies hit have their combat Attack reduced by 20% for 10s.',
      effectValues: {
        damage: { 30: 2427.2 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Guardian Body',
      effectTemplate: 'Gains +{hp}% max HP while in combat.',
      effectValues: {
        hp: { 30: 50 },
      },
      ascensionEffects: [
        'HP +4%',
        'HP +8%',
        'HP +12%',
        'HP +16%',
        'HP +20%',
      ],
    },
    {
      name: 'Chosen Descendants',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 30 },
      },
      ascensionEffects: [],
    },
    {
      name: 'Unrelenting Will',
      effectTemplate: 'When an allied Earth Palmon is defeated, increases all allied Earth Palmon\'s Attack by 10%, stacking up to 3 times.',
      effectValues: {},
      ascensionEffects: [],
    },
    {
      name: 'Earth Watch',
      effectTemplate: 'In combat, allied back-row Earth Palmon take 10% less damage from Fire Palmon. Increases own Tenacity by 20%.',
      effectValues: {},
      ascensionEffects: [],
    },
  ],
  thunderbulk: [
    {
      name: 'Quaking Hoof Assault',
      effectTemplate: 'Deals {damage}% damage to a single enemy.',
      effectValues: {
        damage: { 30: 1054.5 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Overwhelming Force',
      effectTemplate: 'Transforms into lightning, dealing {damage}% damage to back-row enemies. Enemies hit have their Tenacity reduced by 30% and Crit Damage Reduction by 50% for 12s.',
      effectValues: {
        damage: { 30: 3404 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Tyrant Body',
      effectTemplate: 'Increases own Attack by 20% and Crit Rate by 30% in combat.',
      effectValues: {},
      ascensionEffects: [
        'Increases own Attack by an additional 2% and Crit Rate by an additional 2%.',
        'Increases own Attack by an additional 4% and Crit Rate by an additional 4%.',
        'Increases own Attack by an additional 6% and Crit Rate by an additional 6%.',
        'Increases own Attack by an additional 8% and Crit Rate by an additional 8%.',
        'Increases own Attack by an additional 10% and Crit Rate by an additional 10%.',
      ],
    },
    {
      name: 'Chosen Descendants',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 30 },
      },
      ascensionEffects: [],
    },
    {
      name: 'Scarred Roar',
      effectTemplate: 'Increases own Attack by 12% for every 10% HP lost, stacking up to 5 times.',
      effectValues: {},
      ascensionEffects: [],
    },
    {
      name: 'Divine Blessing',
      effectTemplate: 'In combat, allied back-row Electric Palmon take 10% less damage from Earth Palmon. Increases own Stun Resist by 25%.',
      effectValues: {},
      ascensionEffects: [],
    },
  ],
  abyssalfin: [
    {
      name: 'Whale Tail Sweep',
      effectTemplate: 'Deals {damage}% damage to 2 random back-row enemies.',
      effectValues: {
        damage: { 30: 503.2 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Tide Spirit Hunt',
      effectTemplate: 'Summons a Sea Spirit, dealing {damage}% damage to 3 random enemies. Enemies hit have their combat Attack reduced by 20% for 10s.',
      effectValues: {
        damage: { 30: 4044.1 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Whale Song Surge',
      effectTemplate: 'Gains +30% Attack while in combat.',
      effectValues: {},
      ascensionEffects: [
        'Increases own Attack by an additional 2% and Crit Rate by an additional 2%.',
        'Increases own Attack by an additional 4% and Crit Rate by an additional 4%.',
        'Increases own Attack by an additional 6% and Crit Rate by an additional 6%.',
        'Increases own Attack by an additional 8% and Crit Rate by an additional 8%.',
        'Increases own Attack by an additional 10% and Crit Rate by an additional 10%.',
      ],
    },
    {
      name: 'Chosen Descendants',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 30 },
      },
      ascensionEffects: [],
    },
    {
      name: 'Raging Tide Power',
      effectTemplate: 'Tide Spirit Hunt\'s Attack reduction effect is increased by 50%.',
      effectValues: {},
      ascensionEffects: [],
    },
    {
      name: 'Deepsea Blessing',
      effectTemplate: 'In combat, allied back-row Water Palmon take 10% less damage from Electric Palmon. Increases own Stun Resist by 25%.',
      effectValues: {},
      ascensionEffects: [],
    },
  ],
  'crimsonblaze-wyrm': [
    {
      name: 'Fire Scale Meteor Shower',
      effectTemplate: 'Deals {damage}% damage to all enemies.',
      effectValues: {
        damage: { 30: 170.2 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Burning Sky',
      effectTemplate: 'Deals {damage}% damage to all enemies, and deals 20% extra damage to burned targets.',
      effectValues: {
        damage: { 30: 3259.7 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Crimsonblaze Might',
      effectTemplate: 'Allied Fire Palmon gain +25% final Defense in combat.',
      effectValues: {},
      ascensionEffects: [
        'Fire Palmon Final Defense +2%.',
        'Fire Palmon Final Defense +4%.',
        'Fire Palmon Final Defense +6%.',
        'Fire Palmon Final Defense +8%.',
        'Fire Palmon Final Defense +10%.',
      ],
    },
    {
      name: 'Chosen Descendants',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 30 },
      },
      ascensionEffects: [],
    },
    {
      name: 'Heavenly Fire Dragon Orb',
      effectTemplate: 'Gains +20% Attack while in combat.',
      effectValues: {},
      ascensionEffects: [],
    },
    {
      name: 'Dragon Breath Domain',
      effectTemplate: 'Increases own Freeze Resist by 25%. In combat, allied back-row Fire Palmon deal +10% damage to Earth targets.',
      effectValues: {},
      ascensionEffects: [],
    },
  ],
  'phantasmal-wyrm': [
    {
      name: 'Playful Blitz',
      effectTemplate: 'Deals {damage}% damage to a single enemy with the highest current HP.',
      effectValues: {
        damage: { 30: 1054.5 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Dimensional Trick',
      effectTemplate: 'Deals {damage}% damage to 4 random enemies, and deals an additional 30% damage to the target with the highest current HP among them.',
      effectValues: {
        damage: { 30: 3811 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Fae Aura',
      effectTemplate: 'Allied Earth Palmon deal +25% final damage in combat (does not stack with Salamantis\'s Predator Instincts effect).',
      effectValues: {},
      ascensionEffects: [
        'Earth Palmon Final Damage +2%.',
        'Earth Palmon Final Damage +4%.',
        'Earth Palmon Final Damage +6%.',
        'Earth Palmon Final Damage +8%.',
        'Earth Palmon Final Damage +10%.',
      ],
    },
    {
      name: 'Chosen Descendants',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 30 },
      },
      ascensionEffects: [],
    },
    {
      name: 'Miracle Echo',
      effectTemplate: 'Fae Aura effect is increased by 50%.',
      effectValues: {},
      ascensionEffects: [],
    },
    {
      name: 'Wondrous Domain',
      effectTemplate: 'When taking fatal damage, immediately restores 30% HP to continue fighting (takes effect only once per battle); in combat, allied back-row Earth Palmon deal +10% damage to Electric targets.',
      effectValues: {},
      ascensionEffects: [],
    },
  ],
  'thunderzenith-wyrm': [
    {
      name: 'Thunder Siege Chain',
      effectTemplate: 'Deals {damage}% damage to 2 random back-row enemies.',
      effectValues: {
        damage: { 30: 455.1 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Thunder Zenith Light',
      effectTemplate: 'Deals {damage}% damage to 2 back-row enemies with the highest Attack. If this attack triggers a critical hit on any target, increases own final Attack by 20% for 11s.',
      effectValues: {
        damage: { 30: 6697 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Thunder Devourer',
      effectTemplate: 'Allied Electric Palmon deal +25% final damage in combat (does not stack with Battereina\'s Bow to the Queen effect).',
      effectValues: {},
      ascensionEffects: [
        'Electric Palmon Final Damage +2%.',
        'Electric Palmon Final Damage +4%.',
        'Electric Palmon Final Damage +6%.',
        'Electric Palmon Final Damage +8%.',
        'Electric Palmon Final Damage +10%.',
      ],
    },
    {
      name: 'Chosen Descendants',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 30 },
      },
      ascensionEffects: [],
    },
    {
      name: 'Otherworld Beast Aspect',
      effectTemplate: 'Thunder Devourer effect is increased by 50%.',
      effectValues: {},
      ascensionEffects: [],
    },
    {
      name: 'Thunder Zenith Domain',
      effectTemplate: 'All allied Electric Palmon are guaranteed to trigger a critical hit when casting their Rage Skill for the first time; in combat, allied back-row Electric Palmon deal +10% damage to Water targets.',
      effectValues: {},
      ascensionEffects: [],
    },
  ],
  'tidewave-wyrm': [
    {
      name: 'Wavefin Slam',
      effectTemplate: 'Deals {damage}% damage to front-row enemies.',
      effectValues: {
        damage: { 30: 862.1 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Tidal Crash',
      effectTemplate: 'Deals {damage}% damage to all enemies, and increases own damage reduction by 20% for 10s.',
      effectValues: {
        damage: { 30: 3248.6 },
      },
      ascensionEffects: [
        'Damage +30%',
        'Damage +70%',
        'Damage +120%',
        'Damage +185%',
        'Damage +270%',
      ],
    },
    {
      name: 'Abyssal Guardian',
      effectTemplate: 'Allied Water Palmon deal +25% Final Damage in combat (does not stack with Regalion\'s King of the Waves effect).',
      effectValues: {},
      ascensionEffects: [
        'Water Palmon Final Damage +2%.',
        'Water Palmon Final Damage +4%.',
        'Water Palmon Final Damage +6%.',
        'Water Palmon Final Damage +8%.',
        'Water Palmon Final Damage +10%.',
      ],
    },
    {
      name: 'Chosen Descendants',
      effectTemplate: 'Gains +{boost}% Total Attack, Defense, and HP.',
      effectValues: {
        boost: { 30: 30 },
      },
      ascensionEffects: [],
    },
    {
      name: 'Will of the Ocean',
      effectTemplate: 'Abyssal Guardian effect is increased by 50%.',
      effectValues: {},
      ascensionEffects: [],
    },
    {
      name: 'Still Water Domain',
      effectTemplate: 'Increases own Stun Resist by 25%; in combat, allied back-row Water Palmon deal +10% damage to Fire targets.',
      effectValues: {},
      ascensionEffects: [],
    },
  ],
};

