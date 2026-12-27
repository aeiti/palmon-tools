import { describe, expect, it } from 'vitest';
import { DESIGN_BOX, ELEMENT_ICONS } from '../data/elementIcons.js';
import { ELEMENTS } from '../data/palmon.js';

const LIMIT = DESIGN_BOX / 2;

// Every number in an SVG path is a coordinate, a radius or a flag. On a box
// this size none of them can legitimately exceed half the box, so the largest
// magnitude in a path is a usable stand-in for its bounding box without
// writing a path parser.
function largestMagnitude(path) {
  const numbers = path.match(/-?\d*\.?\d+/g) || [];
  return Math.max(...numbers.map((n) => Math.abs(Number(n))));
}

describe('element icons', () => {
  it('covers every element', () => {
    // Adding a fifth element must not leave a hole in the wheel.
    const missing = ELEMENTS.filter((e) => !ELEMENT_ICONS[e.key]).map(
      (e) => e.key,
    );
    expect(missing).toEqual([]);
  });

  it('defines no icon for an element that does not exist', () => {
    const known = new Set(ELEMENTS.map((e) => e.key));
    expect(Object.keys(ELEMENT_ICONS).filter((k) => !known.has(k))).toEqual([]);
  });

  it.each(Object.entries(ELEMENT_ICONS))(
    '%s is drawn inside the design box',
    (key, icon) => {
      // The bug this file exists to stop: the old droplet reached 28 units
      // below centre and the old triangle 18 across, against a box of 12.
      expect(largestMagnitude(icon.path)).toBeLessThanOrEqual(LIMIT);
    },
  );

  it.each(
    Object.entries(ELEMENT_ICONS).filter(([, icon]) => icon.highlight),
  )('%s keeps its highlight inside the design box', (key, icon) => {
    expect(largestMagnitude(icon.highlight)).toBeLessThanOrEqual(LIMIT);
  });

  it.each(Object.entries(ELEMENT_ICONS))(
    '%s uses scale only as an optical nudge',
    (key, icon) => {
      // A scale far from 1 means the path was not drawn to the box and is
      // being resized after the fact, which is how the sizes drifted before.
      expect(icon.scale).toBeGreaterThanOrEqual(0.8);
      expect(icon.scale).toBeLessThanOrEqual(1.2);
    },
  );
});
