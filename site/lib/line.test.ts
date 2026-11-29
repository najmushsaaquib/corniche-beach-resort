import { describe, expect, it } from 'vitest';
import { landing, restingX, sagAt } from './line';

describe('drying line', () => {
  it('anchors the string at both edges and sags most in the middle', () => {
    expect(sagAt(0, 20)).toBe(0);
    expect(sagAt(1, 20)).toBe(0);
    expect(sagAt(0.5, 20)).toBe(20);
    expect(sagAt(0.25, 20)).toBeLessThan(20);
  });

  it('rests print k at the left edge', () => {
    expect(restingX(0, 24, 300)).toBe(24);
    expect(restingX(3, 24, 300)).toBe(24 - 900);
  });

  it('lands on the nearest print, carried on by a fling, and never past the ends', () => {
    const edge = 20;
    const step = 300;
    expect(landing(restingX(2, edge, step) - 100, 0, edge, step, 8)).toBe(2);
    expect(landing(restingX(2, edge, step) - 200, 0, edge, step, 8)).toBe(3);
    expect(landing(restingX(2, edge, step), -2000, edge, step, 8)).toBeGreaterThan(2);
    expect(landing(restingX(0, edge, step), 3000, edge, step, 8)).toBe(0);
    expect(landing(restingX(7, edge, step), -3000, edge, step, 8)).toBe(7);
  });
});
