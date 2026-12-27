// Element icons for the Type Chart's counter wheel.
//
// Every icon is drawn on ONE design box: DESIGN_BOX units square, centred on
// (0,0), so each path's coordinates run from -12 to 12 on both axes. That is
// the whole point of this file. The icons used to be drawn freehand at
// whatever size suited each shape — the droplet stood 48 units tall and hung
// four units below centre, the triangle was 36 wide, the bolt and flame were
// nearer 25 — so on the wheel they read as four different sizes.
//
// `scale` is an optical nudge on top of that, never a substitute for drawing
// to the box: equal bounding boxes do not look equal, because a solid wide
// shape carries more visual mass than a thin sparse one. The triangle is
// pulled in slightly and the bolt pushed out. Anything far from 1 means the
// path was not drawn to the box — see the tests.
//
// `highlight` is a second path drawn over the first in the same colour at low
// opacity: a bright spot on the droplet, an inner core in the flame, a snow
// cap on the mountain, a lit upper half on the bolt. It is what makes them
// read as objects rather than silhouettes. Optional.

export const DESIGN_BOX = 24;

export const ELEMENT_ICONS = {
  water: {
    scale: 1,
    path: 'M0 -11C2.6 -5.4 7.5 -2 7.5 3.5A7.5 7.5 0 0 1 -7.5 3.5C-7.5 -2 -2.6 -5.4 0 -11Z',
    highlight:
      'M-2.6 1.6a1.9 2.6 0 1 0 0 5.2 1.9 2.6 0 1 0 0 -5.2Z',
  },
  fire: {
    scale: 1,
    path: 'M0.6 -11C2.2 -5.2 8 -3.4 8 2.6 8 8 3.6 11 -0.4 11 -5.2 11 -8 7.4 -8 2.8 -8 -0.8 -6.2 -3.2 -4 -5.2 -3.6 -2.2 -2.4 -0.8 -1.2 -1.4 -3 -5.6 -2 -8.6 0.6 -11Z',
    // A smaller flame sharing the outer silhouette's lower bulb. An earlier
    // version sat off to one side and read as a bite out of the flame.
    highlight:
      'M0 -1.5C1.6 2 3.8 3.2 3.8 6 3.8 8.6 2 10 -0.2 10 -2.5 10 -4.2 8.4 -4.2 6 -4.2 3.6 -1.8 2 0 -1.5Z',
  },
  earth: {
    // A triangle reads heavier than its box, so it is pulled in furthest.
    scale: 0.9,
    path: 'M0 -10.5 11 10.5 -11 10.5Z',
    // The whole left face, lit. A snow cap was tried first and rendered as a
    // nick at the apex — too small a feature to survive at wheel scale.
    highlight: 'M0 -10.5 0 10.5 -11 10.5Z',
  },
  electric: {
    // Thin and sparse: the only one pushed outwards.
    scale: 1.06,
    path: 'M2.6 -11 -8 1.6 -1 1.6 -2.6 11 8 -1.6 1 -1.6Z',
    highlight: 'M2.6 -11 -8 1.6 -1 1.6Z',
  },
};
