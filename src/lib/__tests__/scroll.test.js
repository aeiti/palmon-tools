import { describe, expect, it } from 'vitest';
import { shouldScrollToTop } from '../scroll.js';

describe('shouldScrollToTop', () => {
  it('scrolls to the top on a pushed navigation', () => {
    expect(shouldScrollToTop({ navigationType: 'PUSH', hash: '' })).toBe(true);
  });

  it('scrolls to the top on a replaced navigation', () => {
    // The legacy-redirect routes navigate with `replace`, and landing at the
    // bottom of the page you were redirected to is the bug all the same.
    expect(shouldScrollToTop({ navigationType: 'REPLACE', hash: '' })).toBe(
      true,
    );
  });

  it('leaves back and forward alone', () => {
    // The browser has already restored where the user was.
    expect(shouldScrollToTop({ navigationType: 'POP', hash: '' })).toBe(false);
  });

  it('leaves a hash target alone', () => {
    // Roster scrolls the named card into view itself.
    expect(
      shouldScrollToTop({ navigationType: 'PUSH', hash: '#palmon-abc123' }),
    ).toBe(false);
  });

  it('leaves a hash target alone on back and forward too', () => {
    expect(
      shouldScrollToTop({ navigationType: 'POP', hash: '#palmon-abc123' }),
    ).toBe(false);
  });
});
