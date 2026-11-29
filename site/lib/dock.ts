/**
 * When the WhatsApp and Call bar (the dock) rises on phones: not straight away, but once the
 * visitor has passed the opening screen and stayed a little while. Once it has risen it
 * stays for the rest of the visit, so it never flickers in and out. The open menu always shows it.
 */
export const DOCK_DWELL_MS = 5000;
const DOCK_DWELL_SPREAD_MS = 2000;

/** How long this visit waits before the dock rises: somewhere between 5 and 7 seconds. */
export function dockDwell(random: () => number = Math.random): number {
  return DOCK_DWELL_MS + Math.round(random() * DOCK_DWELL_SPREAD_MS);
}

export function dockShown(s: {
  menuOpen: boolean;
  risen: boolean;
  pastHero: boolean;
  dwellMs: number;
  waitMs?: number;
}): boolean {
  return s.menuOpen || s.risen || (s.pastHero && s.dwellMs >= (s.waitMs ?? DOCK_DWELL_MS));
}
