import { describe, expect, it } from 'vitest';
import { DOCK_DWELL_MS, dockShown } from './dock';

const first = { menuOpen: false, risen: false, pastHero: true, dwellMs: DOCK_DWELL_MS };

describe('dockShown', () => {
  it('waits until the visitor is past the opening screen and has stayed a while', () => {
    expect(dockShown(first)).toBe(true);
    expect(dockShown({ ...first, pastHero: false })).toBe(false);
    expect(dockShown({ ...first, dwellMs: DOCK_DWELL_MS - 1 })).toBe(false);
  });

  it('stays once it has risen, even back at the top', () => {
    expect(dockShown({ ...first, risen: true, pastHero: false })).toBe(true);
  });

  it('always shows with the menu open', () => {
    expect(dockShown({ menuOpen: true, risen: false, pastHero: false, dwellMs: 0 })).toBe(true);
  });
});
