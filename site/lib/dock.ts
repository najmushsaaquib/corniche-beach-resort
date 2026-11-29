/**
 * When the WhatsApp and Call bar (the dock) rises on phones: not straight away, but once the
 * visitor has passed the opening screen and stayed a little while. Once it has risen it
 * stays for the rest of the visit, so it never flickers in and out. The open menu always shows it.
 */
export const DOCK_DWELL_MS = 6000;

export function dockShown(s: { menuOpen: boolean; risen: boolean; pastHero: boolean; dwellMs: number }): boolean {
  return s.menuOpen || s.risen || (s.pastHero && s.dwellMs >= DOCK_DWELL_MS);
}
