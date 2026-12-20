// Slot geometry for each Aura's tree, transcribed from the in-game screens so
// the reference diagram reads like the real thing: a flame, a triangle, a
// lightning trident in a ring, and Water's three stacked swirls. Each slot is
// [x, y, colour] in a 320×520 viewBox. Counts per Aura are 6 purple, 6 amber,
// 4 red, 4 blue, 4 green = 24.
//
// `silhouette` is the faint element glyph behind the slots; `rings` are faint
// concentric circles (the flame's swirl, the trident's ring). `connectors` are
// the branch lines drawn behind the gems — each a polyline of [x, y] points —
// that tie the slots along a branch down to the three linked-skill nodes. The
// nodes feed the closed central-skill emblem. `colour` keys match the gem
// palette in AuraTree.jsx.

const VIEWBOX = '0 0 320 520';

const electric = {
  key: 'electric',
  viewBox: VIEWBOX,
  silhouette:
    'M160 56 L190 150 L152 150 L176 252 L132 252 L160 362 L150 262 L188 262 L160 150 L198 150 Z',
  rings: [[160, 214, 142]],
  slots: [
    [138, 74, 'blue'],
    [182, 74, 'blue'],
    [160, 112, 'blue'],
    [160, 150, 'blue'],
    [58, 140, 'red'],
    [100, 112, 'red'],
    [126, 168, 'red'],
    [96, 210, 'red'],
    [262, 140, 'green'],
    [220, 112, 'green'],
    [194, 168, 'green'],
    [224, 210, 'green'],
    [160, 198, 'purple'],
    [160, 282, 'purple'],
    [82, 256, 'purple'],
    [114, 318, 'purple'],
    [238, 256, 'purple'],
    [206, 318, 'purple'],
    [160, 240, 'amber'],
    [160, 324, 'amber'],
    [122, 286, 'amber'],
    [152, 346, 'amber'],
    [198, 286, 'amber'],
    [168, 346, 'amber'],
  ],
  connectors: [
    [[160, 112], [160, 150], [160, 198], [160, 240], [160, 282], [160, 324], [160, 404], [160, 464]],
    [[138, 74], [160, 112]],
    [[182, 74], [160, 112]],
    [[160, 150], [126, 168], [100, 112], [58, 140]],
    [[126, 168], [96, 210]],
    [[82, 256], [114, 318], [118, 392]],
    [[122, 286], [152, 346], [118, 392]],
    [[160, 150], [194, 168], [220, 112], [262, 140]],
    [[194, 168], [224, 210]],
    [[238, 256], [206, 318], [202, 392]],
    [[198, 286], [168, 346], [202, 392]],
    [[118, 392], [160, 464]],
    [[202, 392], [160, 464]],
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
  viewBox: VIEWBOX,
  silhouette:
    'M160 46 C110 118 84 172 108 244 C122 292 150 324 160 366 C170 324 198 292 212 244 C236 172 210 118 160 46 Z',
  rings: [
    [160, 300, 22],
    [160, 300, 38],
    [160, 300, 54],
  ],
  slots: [
    [160, 60, 'blue'],
    [160, 100, 'blue'],
    [160, 140, 'blue'],
    [160, 180, 'blue'],
    [108, 162, 'red'],
    [138, 134, 'red'],
    [76, 214, 'red'],
    [114, 222, 'red'],
    [212, 162, 'green'],
    [182, 134, 'green'],
    [244, 214, 'green'],
    [206, 222, 'green'],
    [54, 274, 'purple'],
    [76, 348, 'purple'],
    [124, 420, 'purple'],
    [266, 274, 'purple'],
    [244, 348, 'purple'],
    [196, 420, 'purple'],
    [160, 224, 'amber'],
    [160, 318, 'amber'],
    [106, 322, 'amber'],
    [214, 322, 'amber'],
    [134, 384, 'amber'],
    [186, 384, 'amber'],
  ],
  connectors: [
    [[160, 60], [160, 224], [160, 318], [160, 456], [160, 486]],
    [[160, 140], [138, 134], [108, 162], [76, 214]],
    [[108, 162], [114, 222]],
    [[54, 274], [76, 348], [124, 420], [124, 444]],
    [[106, 322], [134, 384], [124, 444]],
    [[160, 140], [182, 134], [212, 162], [244, 214]],
    [[212, 162], [206, 222]],
    [[266, 274], [244, 348], [196, 420], [196, 444]],
    [[214, 322], [186, 384], [196, 444]],
    [[124, 444], [160, 486]],
    [[196, 444], [160, 486]],
  ],
  skills: {
    links: [
      [124, 444],
      [160, 456],
      [196, 444],
    ],
    central: [160, 486],
  },
};

const earth = {
  key: 'earth',
  viewBox: VIEWBOX,
  silhouette:
    'M160 70 L276 360 Q280 372 268 372 L52 372 Q40 372 44 360 Z M160 120 L238 352 L82 352 Z',
  rings: [],
  slots: [
    [160, 76, 'blue'],
    [132, 128, 'blue'],
    [110, 186, 'blue'],
    [90, 244, 'blue'],
    [190, 128, 'amber'],
    [212, 186, 'amber'],
    [232, 244, 'amber'],
    [160, 162, 'amber'],
    [160, 228, 'amber'],
    [160, 292, 'amber'],
    [88, 360, 'red'],
    [122, 360, 'red'],
    [156, 360, 'red'],
    [96, 312, 'red'],
    [164, 360, 'green'],
    [198, 360, 'green'],
    [232, 360, 'green'],
    [224, 312, 'green'],
    [48, 360, 'purple'],
    [272, 360, 'purple'],
    [66, 300, 'purple'],
    [254, 300, 'purple'],
    [112, 336, 'purple'],
    [208, 336, 'purple'],
  ],
  connectors: [
    [[160, 76], [132, 128], [110, 186], [90, 244], [66, 300], [48, 360]],
    [[160, 76], [190, 128], [212, 186], [232, 244], [254, 300], [272, 360]],
    [[160, 162], [160, 228], [160, 292], [160, 422], [160, 476]],
    [[48, 360], [88, 360], [122, 360], [156, 360]],
    [[164, 360], [198, 360], [232, 360], [272, 360]],
    [[96, 312], [112, 336], [122, 410]],
    [[224, 312], [208, 336], [198, 410]],
    [[122, 410], [160, 476]],
    [[198, 410], [160, 476]],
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

// Water: three swirl glyphs stacked top → middle → bottom. The linked-skill
// nodes and central emblem run down the right-hand side, as in-game.
const water = {
  key: 'water',
  viewBox: VIEWBOX,
  silhouette:
    'M150 58 C104 72 92 126 128 148 C158 166 196 148 190 114 M118 226 C72 240 60 294 96 316 C126 334 164 316 158 282 M196 398 C150 412 138 466 174 488 C204 506 242 488 236 454',
  rings: [],
  slots: [
    [112, 62, 'red'],
    [176, 62, 'red'],
    [96, 108, 'red'],
    [168, 108, 'red'],
    [60, 148, 'purple'],
    [142, 92, 'purple'],
    [118, 158, 'amber'],
    [196, 148, 'amber'],
    [70, 216, 'blue'],
    [112, 200, 'blue'],
    [152, 216, 'blue'],
    [68, 288, 'blue'],
    [108, 262, 'purple'],
    [160, 246, 'amber'],
    [110, 330, 'purple'],
    [156, 320, 'amber'],
    [196, 398, 'purple'],
    [236, 408, 'amber'],
    [120, 452, 'purple'],
    [168, 436, 'amber'],
    [150, 490, 'green'],
    [210, 490, 'green'],
    [96, 470, 'green'],
    [252, 452, 'green'],
  ],
  connectors: [
    [[142, 92], [196, 148], [248, 250]],
    [[160, 246], [156, 320], [258, 320]],
    [[168, 436], [236, 408], [248, 390]],
    [[248, 250], [292, 320]],
    [[258, 320], [292, 320]],
    [[248, 390], [292, 320]],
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
