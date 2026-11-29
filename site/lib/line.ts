/** The drying line's arithmetic, apart from React so it can be tested. */

/** The string's drop below its anchors at a point t (0–1) across the stage: a parabola. */
export const sagAt = (t: number, sag: number) => 4 * sag * t * (1 - t);

/** The resting strip offset that puts print k at the left edge. */
export const restingX = (k: number, edge: number, step: number) => edge - k * step;

/** The print to come to rest on after a fling: the projected landing spot, rounded and clamped. */
export function landing(x: number, velocity: number, edge: number, step: number, count: number) {
  // A flick coasts: project where the strip would drift to, as with friction.
  const projected = x + velocity * 0.32;
  return Math.max(0, Math.min(count - 1, Math.round((edge - projected) / step)));
}
