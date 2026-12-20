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
  viewBox: '0 0 330 560',
  silhouette: null,
  rings: [],
  glyphs: [
    'M118.0 112.0 L118.8 112.3 L119.4 113.0 L119.5 114.1 L119.0 115.3 L117.9 116.2 L116.3 116.8 L114.3 116.7 L112.3 115.7 L110.6 114.0 L109.5 111.5 L109.3 108.6 L110.2 105.5 L112.2 102.6 L115.3 100.4 L119.1 99.3 L123.4 99.5 L127.6 101.2 L131.2 104.4 L133.8 108.7 L134.9 114.0 L134.2 119.5 L131.6 124.8 L127.3 129.2 L121.5 132.1 L114.9 133.0 L108.1 131.7 L101.8 128.2 L96.8 122.7 L93.6 115.6 L92.9 107.6 L94.8 99.5 L99.4 92.2 L106.2 86.6 L114.7 83.3 L124.0 82.9 L133.3 85.5 L141.5 91.1 L147.6 99.3 L151.0 109.1 L151.0 119.9 L147.6 130.3 L140.9 139.3 L131.4 145.9 L120.1 149.3 L108.1 148.9 L96.5 144.6 L86.7 136.7',
    'M118.0 290.0 L118.8 290.3 L119.4 291.0 L119.5 292.1 L119.0 293.3 L117.9 294.2 L116.3 294.8 L114.3 294.7 L112.3 293.7 L110.6 292.0 L109.5 289.5 L109.3 286.6 L110.2 283.5 L112.2 280.6 L115.3 278.4 L119.1 277.3 L123.4 277.5 L127.6 279.2 L131.2 282.4 L133.8 286.7 L134.9 292.0 L134.2 297.5 L131.6 302.8 L127.3 307.2 L121.5 310.1 L114.9 311.0 L108.1 309.7 L101.8 306.2 L96.8 300.7 L93.6 293.6 L92.9 285.6 L94.8 277.5 L99.4 270.2 L106.2 264.6 L114.7 261.3 L124.0 260.9 L133.3 263.5 L141.5 269.1 L147.6 277.3 L151.0 287.1 L151.0 297.9 L147.6 308.3 L140.9 317.3 L131.4 323.9 L120.1 327.3 L108.1 326.9 L96.5 322.6 L86.7 314.7',
    'M118.0 468.0 L118.8 468.3 L119.4 469.0 L119.5 470.1 L119.0 471.3 L117.9 472.2 L116.3 472.8 L114.3 472.7 L112.3 471.7 L110.6 470.0 L109.5 467.5 L109.3 464.6 L110.2 461.5 L112.2 458.6 L115.3 456.4 L119.1 455.3 L123.4 455.5 L127.6 457.2 L131.2 460.4 L133.8 464.7 L134.9 470.0 L134.2 475.5 L131.6 480.8 L127.3 485.2 L121.5 488.1 L114.9 489.0 L108.1 487.7 L101.8 484.2 L96.8 478.7 L93.6 471.6 L92.9 463.6 L94.8 455.5 L99.4 448.2 L106.2 442.6 L114.7 439.3 L124.0 438.9 L133.3 441.5 L141.5 447.1 L147.6 455.3 L151.0 465.1 L151.0 475.9 L147.6 486.3 L140.9 495.3 L131.4 501.9 L120.1 505.3 L108.1 504.9 L96.5 500.6 L86.7 492.7',
  ],
  slots: [
    [166, 92, 'red'],
    [138, 64, 'red'],
    [98, 64, 'red'],
    [70, 92, 'red'],
    [70, 132, 'amber'],
    [98, 160, 'amber'],
    [138, 160, 'purple'],
    [166, 132, 'purple'],
    [166, 270, 'blue'],
    [138, 242, 'blue'],
    [98, 242, 'blue'],
    [70, 270, 'blue'],
    [70, 310, 'amber'],
    [98, 338, 'amber'],
    [138, 338, 'purple'],
    [166, 310, 'purple'],
    [166, 448, 'green'],
    [138, 420, 'green'],
    [98, 420, 'green'],
    [70, 448, 'green'],
    [70, 488, 'amber'],
    [98, 516, 'amber'],
    [138, 516, 'purple'],
    [166, 488, 'purple'],
  ],
  connectors: [
    [[166, 92], [138, 64], [98, 64], [70, 92], [70, 132], [98, 160], [138, 160], [166, 132]],
    [[166, 92], [232, 112]],
    [[166, 132], [232, 112]],
    [[166, 270], [138, 242], [98, 242], [70, 270], [70, 310], [98, 338], [138, 338], [166, 310]],
    [[166, 270], [232, 290]],
    [[166, 310], [232, 290]],
    [[166, 448], [138, 420], [98, 420], [70, 448], [70, 488], [98, 516], [138, 516], [166, 488]],
    [[166, 448], [232, 468]],
    [[166, 488], [232, 468]],
    [[232, 112], [232, 290], [232, 468]],
    [[232, 112], [294, 290]],
    [[232, 290], [294, 290]],
    [[232, 468], [294, 290]],
  ],
  skills: {
    links: [
      [232, 112],
      [232, 290],
      [232, 468],
    ],
    central: [294, 290],
  },
};

// All four Auras default to the Water layout for now (see the file header).
export const AURA_LAYOUTS = {
  water,
  fire: water,
  earth: water,
  electric: water,
};
