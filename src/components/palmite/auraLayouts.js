// Slot geometry for each Aura's tree, transcribed from the in-game screens so
// the reference diagram reads like the real thing: a flame, a triangle, a
// lightning trident, and Water's stacked swirls. Each slot is [x, y, colour]
// in a 320×510 viewBox. Fire / Earth / Electric are symmetric in position
// about x=160, but the two wings carry different colours (red left, green
// right), so slots are listed explicitly. Water scrolls vertically in-game and
// is the least literal here.
//
// `silhouette` is the faint element glyph drawn behind the slots. `skills`
// gives the three linked-skill node positions and the central hexagon — drawn
// as a row feeding the central node, the diagram's shorthand for "all three
// linked skills power the central skill". `colour` keys match PALMITE_COLOURS.

const electric = {
  key: 'electric',
  viewBox: '0 0 320 510',
  silhouette:
    'M160 56 L190 150 L152 150 L176 252 L132 252 L160 362 L150 262 L188 262 L160 150 L198 150 Z',
  slots: [
    // blue centre column (V at top)
    [138, 74, 'blue'],
    [182, 74, 'blue'],
    [160, 112, 'blue'],
    [160, 150, 'blue'],
    // red left wing
    [58, 140, 'red'],
    [100, 112, 'red'],
    [126, 168, 'red'],
    [96, 210, 'red'],
    // green right wing (mirror of red)
    [262, 140, 'green'],
    [220, 112, 'green'],
    [194, 168, 'green'],
    [224, 210, 'green'],
    // purple (centre + both strands)
    [160, 198, 'purple'],
    [160, 282, 'purple'],
    [82, 256, 'purple'],
    [114, 318, 'purple'],
    [238, 256, 'purple'],
    [206, 318, 'purple'],
    // amber (centre + both strands)
    [160, 240, 'amber'],
    [160, 324, 'amber'],
    [122, 286, 'amber'],
    [152, 346, 'amber'],
    [198, 286, 'amber'],
    [168, 346, 'amber'],
  ],
  skills: {
    links: [
      [118, 392],
      [160, 404],
      [202, 392],
    ],
    central: [160, 464],
  },
};

const fire = {
  key: 'fire',
  viewBox: '0 0 320 510',
  silhouette:
    'M160 46 C110 118 84 172 108 244 C122 292 150 324 160 366 C170 324 198 292 212 244 C236 172 210 118 160 46 Z',
  slots: [
    // blue centre column
    [160, 60, 'blue'],
    [160, 100, 'blue'],
    [160, 140, 'blue'],
    [160, 180, 'blue'],
    // red upper-left cluster
    [108, 162, 'red'],
    [138, 134, 'red'],
    [76, 214, 'red'],
    [114, 222, 'red'],
    // green upper-right cluster (mirror of red)
    [212, 162, 'green'],
    [182, 134, 'green'],
    [244, 214, 'green'],
    [206, 222, 'green'],
    // purple on the outer flame curve
    [54, 274, 'purple'],
    [76, 348, 'purple'],
    [124, 420, 'purple'],
    [266, 274, 'purple'],
    [244, 348, 'purple'],
    [196, 420, 'purple'],
    // amber lower-inner
    [160, 224, 'amber'],
    [160, 318, 'amber'],
    [106, 322, 'amber'],
    [214, 322, 'amber'],
    [134, 384, 'amber'],
    [186, 384, 'amber'],
  ],
  skills: {
    links: [
      [124, 444],
      [160, 456],
      [196, 444],
    ],
    central: [160, 494],
  },
};

const earth = {
  key: 'earth',
  viewBox: '0 0 320 510',
  silhouette: 'M160 70 L276 360 Q280 372 268 372 L52 372 Q40 372 44 360 Z',
  slots: [
    // blue down the left inner edge + apex
    [160, 76, 'blue'],
    [132, 128, 'blue'],
    [110, 186, 'blue'],
    [90, 244, 'blue'],
    // amber down the right inner edge + centre column
    [190, 128, 'amber'],
    [212, 186, 'amber'],
    [232, 244, 'amber'],
    [160, 162, 'amber'],
    [160, 228, 'amber'],
    [160, 292, 'amber'],
    // red bottom-left
    [88, 360, 'red'],
    [122, 360, 'red'],
    [156, 360, 'red'],
    [96, 312, 'red'],
    // green bottom-right
    [164, 360, 'green'],
    [198, 360, 'green'],
    [232, 360, 'green'],
    [224, 312, 'green'],
    // purple corners + edge mids
    [48, 360, 'purple'],
    [272, 360, 'purple'],
    [66, 300, 'purple'],
    [254, 300, 'purple'],
    [112, 336, 'purple'],
    [208, 336, 'purple'],
  ],
  skills: {
    links: [
      [122, 410],
      [160, 422],
      [198, 410],
    ],
    central: [160, 476],
  },
};

// Water: three swirl glyphs stacked top → middle → bottom, with a red cluster
// up top, blue in the middle, green at the bottom, and purple/amber threaded
// through. Less literal than the others (the in-game tree scrolls vertically).
const water = {
  key: 'water',
  viewBox: '0 0 320 510',
  silhouette:
    'M150 58 C104 72 92 126 128 148 C158 166 196 148 190 114 M118 226 C72 240 60 294 96 316 C126 334 164 316 158 282 M196 398 C150 412 138 466 174 488 C204 506 242 488 236 454',
  slots: [
    // top cluster — red
    [112, 62, 'red'],
    [176, 62, 'red'],
    [96, 108, 'red'],
    [168, 108, 'red'],
    [60, 148, 'purple'],
    [142, 92, 'purple'],
    [118, 158, 'amber'],
    [196, 148, 'amber'],
    // middle cluster — blue
    [70, 216, 'blue'],
    [112, 200, 'blue'],
    [152, 216, 'blue'],
    [68, 288, 'blue'],
    [108, 262, 'purple'],
    [160, 246, 'amber'],
    [110, 330, 'purple'],
    [156, 320, 'amber'],
    // bottom cluster — green
    [196, 398, 'purple'],
    [236, 408, 'amber'],
    [120, 452, 'purple'],
    [168, 436, 'amber'],
    [150, 490, 'green'],
    [210, 490, 'green'],
    [96, 470, 'green'],
    [252, 452, 'green'],
  ],
  skills: {
    links: [
      [248, 250],
      [258, 320],
      [248, 390],
    ],
    central: [292, 320],
  },
};

export const AURA_LAYOUTS = { water, fire, earth, electric };
