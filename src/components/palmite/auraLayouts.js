// Slot geometry for an Aura's tree. Every Aura has the same gem counts — 6
// purple, 6 amber, 4 red, 4 blue, 4 green = 24 — so for now all four share the
// Water layout (three stacked ring-clusters) for a clean, consistent look; the
// per-element branch layouts (flame, triangle, lightning trident) need more
// work before they're restored, and their history is in git.
//
// `silhouette` is the faint element glyph behind the slots; `rings` are faint
// concentric circles; `glyphs` are stroke-only spiral guides. `connectors` are
// the branch lines drawn behind the gems — each a polyline of [x, y] points —
// that tie the slots along a branch down to the three linked-skill nodes. The
// nodes feed the closed central-skill emblem. `colour` keys match the gem
// palette in AuraTree.jsx. The element tint comes from AuraTree's own per-key
// map, so each Aura keeps its own colour over the shared geometry.

// Water: three ring-clusters (top → middle → bottom), each eight gems around a
// spiral glyph — four of the cluster's signature colour plus two purple and two
// amber. The linked-skill nodes and central emblem run down the right-hand
// side, as in-game.
const water = {
  key: 'water',
  viewBox: '0 0 340 560',
  silhouette: null,
  rings: [],
  glyphs: [
    'M150.0 112.0 L150.8 112.3 L151.3 113.0 L151.5 114.0 L151.0 115.2 L150.0 116.2 L148.5 116.8 L146.6 116.7 L144.6 115.9 L142.9 114.3 L141.7 112.0 L141.3 109.2 L141.9 106.1 L143.6 103.2 L146.4 100.9 L150.0 99.5 L154.1 99.3 L158.3 100.5 L162.1 103.2 L165.1 107.1 L166.7 112.0 L166.6 117.4 L164.8 122.8 L161.3 127.5 L156.2 131.0 L150.0 132.8 L143.3 132.6 L136.8 130.2 L131.1 125.7 L127.0 119.5 L125.0 112.0 L125.4 104.0 L128.4 96.3 L133.8 89.8 L141.2 85.1 L150.0 82.8 L159.3 83.5 L168.1 87.1 L175.6 93.4 L180.9 102.0 L183.3 112.0 L182.5 122.6 L178.3 132.6 L171.1 141.0 L161.3 146.9 L150.0 149.5 L138.2 148.5 L127.0 143.7 L117.6 135.5',
    'M120.0 290.0 L120.8 290.3 L121.3 291.0 L121.5 292.0 L121.0 293.2 L120.0 294.2 L118.5 294.8 L116.6 294.7 L114.6 293.9 L112.9 292.3 L111.7 290.0 L111.3 287.2 L111.9 284.1 L113.6 281.2 L116.4 278.9 L120.0 277.5 L124.1 277.3 L128.3 278.5 L132.1 281.2 L135.1 285.1 L136.7 290.0 L136.6 295.4 L134.8 300.8 L131.3 305.5 L126.2 309.0 L120.0 310.8 L113.3 310.6 L106.8 308.2 L101.1 303.7 L97.0 297.5 L95.0 290.0 L95.4 282.0 L98.4 274.3 L103.8 267.8 L111.2 263.1 L120.0 260.8 L129.3 261.5 L138.1 265.1 L145.6 271.4 L150.9 280.0 L153.3 290.0 L152.5 300.6 L148.3 310.6 L141.1 319.0 L131.3 324.9 L120.0 327.5 L108.2 326.5 L97.0 321.7 L87.6 313.5',
    'M190.0 460.0 L190.8 460.3 L191.3 461.0 L191.5 462.0 L191.0 463.2 L190.0 464.2 L188.5 464.8 L186.6 464.7 L184.6 463.9 L182.9 462.3 L181.7 460.0 L181.3 457.2 L181.9 454.1 L183.6 451.2 L186.4 448.9 L190.0 447.5 L194.1 447.3 L198.3 448.5 L202.1 451.2 L205.1 455.1 L206.7 460.0 L206.6 465.4 L204.8 470.8 L201.3 475.5 L196.2 479.0 L190.0 480.8 L183.3 480.6 L176.8 478.2 L171.1 473.7 L167.0 467.5 L165.0 460.0 L165.4 452.0 L168.4 444.3 L173.8 437.8 L181.2 433.1 L190.0 430.8 L199.3 431.5 L208.1 435.1 L215.6 441.4 L220.9 450.0 L223.3 460.0 L222.5 470.6 L218.3 480.6 L211.1 489.0 L201.3 494.9 L190.0 497.5 L178.2 496.5 L167.0 491.7 L157.6 483.5',
  ],
  slots: [
    [150, 54, 'red'],
    [191, 71, 'red'],
    [208, 112, 'red'],
    [191, 153, 'amber'],
    [150, 170, 'purple'],
    [109, 153, 'amber'],
    [92, 112, 'purple'],
    [109, 71, 'red'],
    [120, 232, 'blue'],
    [161, 249, 'blue'],
    [178, 290, 'amber'],
    [161, 331, 'amber'],
    [120, 348, 'purple'],
    [79, 331, 'blue'],
    [62, 290, 'purple'],
    [79, 249, 'blue'],
    [190, 402, 'purple'],
    [231, 419, 'amber'],
    [248, 460, 'green'],
    [231, 501, 'green'],
    [190, 518, 'green'],
    [149, 501, 'green'],
    [132, 460, 'amber'],
    [149, 419, 'purple'],
  ],
  connectors: [
    [[208, 112], [272, 232]],
    [[178, 290], [268, 345]],
    [[248, 460], [272, 458]],
    [[272, 232], [268, 345], [272, 458]],
    [[272, 232], [312, 345]],
    [[268, 345], [312, 345]],
    [[272, 458], [312, 345]],
  ],
  skills: {
    links: [
      [272, 232],
      [268, 345],
      [272, 458],
    ],
    central: [312, 345],
  },
};

// All four Auras default to the Water layout for now (see the file header).
export const AURA_LAYOUTS = {
  water,
  fire: water,
  earth: water,
  electric: water,
};
