import { describe, expect, it } from 'vitest';
import { nextTab } from './tabs';

describe('nextTab', () => {
  it('wraps the arrow keys and jumps with Home and End', () => {
    expect(nextTab('ArrowRight', 3, 4)).toBe(0);
    expect(nextTab('ArrowLeft', 0, 4)).toBe(3);
    expect(nextTab('Home', 2, 4)).toBe(0);
    expect(nextTab('End', 0, 4)).toBe(3);
    expect(nextTab('Enter', 1, 4)).toBeNull();
  });
});
