// Ported from ../mihrab-ummah (packages/web/lib/tabs.ts).
/** Where a key moves the selection along `count` tabs, or `null` for a key tabs don't take. */
export function nextTab(key: string, at: number, count: number): number | null {
  if (key === 'ArrowRight') return (at + 1) % count;
  if (key === 'ArrowLeft') return (at - 1 + count) % count;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return null;
}
