// Slot geometry for an Aura's tree. Every Aura has the same gem counts — 6
// purple, 6 amber, 4 red, 4 blue, 4 green = 24 — so for now all four share the
// Water layout (three stacked swirls) for a clean, consistent look; the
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
  viewBox: '0 0 335 560',
  silhouette: null,
  rings: [],
  glyphs: [
    'M135.0 100.0 L135.8 100.3 L136.3 101.0 L136.5 102.0 L136.0 103.1 L135.0 104.1 L133.5 104.7 L131.6 104.7 L129.7 103.9 L127.9 102.3 L126.7 100.0 L126.4 97.2 L127.0 94.2 L128.7 91.3 L131.4 89.0 L135.0 87.6 L139.1 87.4 L143.3 88.6 L147.0 91.3 L149.9 95.1 L151.5 100.0 L151.5 105.4 L149.7 110.7 L146.2 115.4 L141.1 118.9 L135.0 120.7 L128.4 120.4 L121.9 118.0 L116.3 113.6 L112.2 107.4 L110.2 100.0 L110.6 92.1 L113.6 84.5 L119.0 77.9 L126.3 73.3 L135.0 71.1 L144.2 71.7 L153.0 75.3 L160.4 81.5 L165.6 90.0 L168.0 100.0 L167.2 110.5 L163.1 120.4 L155.9 128.7 L146.2 134.6 L135.0 137.2 L123.3 136.1',
    'M108.0 282.0 L108.8 282.3 L109.3 283.0 L109.5 284.0 L109.0 285.1 L108.0 286.1 L106.5 286.7 L104.6 286.7 L102.7 285.9 L100.9 284.3 L99.7 282.0 L99.4 279.2 L100.0 276.2 L101.7 273.3 L104.4 271.0 L108.0 269.6 L112.1 269.4 L116.3 270.6 L120.0 273.3 L122.9 277.1 L124.5 282.0 L124.5 287.4 L122.7 292.7 L119.2 297.4 L114.1 300.9 L108.0 302.7 L101.4 302.4 L94.9 300.0 L89.3 295.6 L85.2 289.4 L83.2 282.0 L83.6 274.1 L86.6 266.5 L92.0 259.9 L99.3 255.3 L108.0 253.1 L117.2 253.7 L126.0 257.3 L133.4 263.5 L138.6 272.0 L141.0 282.0 L140.2 292.5 L136.1 302.4 L128.9 310.7 L119.2 316.6 L108.0 319.2 L96.3 318.1',
    'M150.0 462.0 L150.8 462.3 L151.3 463.0 L151.5 464.0 L151.0 465.1 L150.0 466.1 L148.5 466.7 L146.6 466.7 L144.7 465.9 L142.9 464.3 L141.7 462.0 L141.4 459.2 L142.0 456.2 L143.7 453.3 L146.4 451.0 L150.0 449.6 L154.1 449.4 L158.3 450.6 L162.0 453.3 L164.9 457.1 L166.5 462.0 L166.5 467.4 L164.7 472.7 L161.2 477.4 L156.1 480.9 L150.0 482.7 L143.4 482.4 L136.9 480.0 L131.3 475.6 L127.2 469.4 L125.2 462.0 L125.6 454.1 L128.6 446.5 L134.0 439.9 L141.3 435.3 L150.0 433.1 L159.2 433.7 L168.0 437.3 L175.4 443.5 L180.6 452.0 L183.0 462.0 L182.2 472.5 L178.1 482.4 L170.9 490.7 L161.2 496.6 L150.0 499.2 L138.3 498.1',
  ],
  slots: [
    [122, 82, 'purple'],
    [168, 98, 'amber'],
    [137, 142, 'purple'],
    [88, 114, 'amber'],
    [99, 58, 'red'],
    [155, 43, 'red'],
    [198, 82, 'red'],
    [192, 140, 'red'],
    [88, 273, 'purple'],
    [136, 263, 'amber'],
    [131, 317, 'purple'],
    [75, 318, 'amber'],
    [56, 264, 'blue'],
    [97, 223, 'blue'],
    [153, 235, 'blue'],
    [178, 288, 'blue'],
    [128, 467, 'purple'],
    [162, 431, 'amber'],
    [189, 478, 'purple'],
    [143, 510, 'amber'],
    [97, 477, 'green'],
    [107, 420, 'green'],
    [160, 398, 'green'],
    [211, 427, 'green'],
  ],
  connectors: [
    [[122, 82], [168, 98]],
    [[168, 98], [137, 142]],
    [[137, 142], [88, 114]],
    [[88, 114], [99, 58]],
    [[99, 58], [155, 43]],
    [[155, 43], [198, 82]],
    [[198, 82], [192, 140]],
    [[192, 140], [255, 175]],
    [[88, 273], [136, 263]],
    [[136, 263], [131, 317]],
    [[131, 317], [75, 318]],
    [[75, 318], [56, 264]],
    [[56, 264], [97, 223]],
    [[97, 223], [153, 235]],
    [[153, 235], [178, 288]],
    [[178, 288], [236, 282]],
    [[128, 467], [162, 431]],
    [[162, 431], [189, 478]],
    [[189, 478], [143, 510]],
    [[143, 510], [97, 477]],
    [[97, 477], [107, 420]],
    [[107, 420], [160, 398]],
    [[160, 398], [211, 427]],
    [[211, 427], [255, 389]],
    [[255, 175], [300, 282]],
    [[236, 282], [300, 282]],
    [[255, 389], [300, 282]],
  ],
  skills: {
    links: [
      [255, 175],
      [236, 282],
      [255, 389],
    ],
    central: [300, 282],
  },
};

// All four Auras default to the Water layout for now (see the file header).
export const AURA_LAYOUTS = {
  water,
  fire: water,
  earth: water,
  electric: water,
};
