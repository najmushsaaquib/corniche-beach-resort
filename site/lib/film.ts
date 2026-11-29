/**
 * Which hero film a visitor gets. The phone held upright gets its own tall cut of the
 * film (cropped from the 1080p source, so it is sharp at its own size and lighter than a
 * landscape file); wider screens get 1080p, or 720p when the screen or connection is modest.
 * Reduced motion, Save-Data and very slow connections get the still alone.
 */
export interface Screen {
  width: number;
  height: number;
  dpr: number;
  reducedMotion: boolean;
  saveData?: boolean;
  /** navigator.connection.effectiveType, where the browser offers it (not Safari). */
  effectiveType?: string;
  av1: boolean;
}

export interface HeroFiles {
  tall: { av1: string; h264: string };
  wide: { av1: string; h264: string };
  wideSmall: { av1: string; h264: string };
}

export function pickHero(files: HeroFiles, s: Screen): string | null {
  if (s.reducedMotion || s.saveData) return null;
  if (s.effectiveType === 'slow-2g' || s.effectiveType === '2g') return null;
  const slow = s.effectiveType === '3g';
  const set =
    s.height > s.width
      ? files.tall
      : !slow && s.width * s.dpr > 1400
        ? files.wide
        : files.wideSmall;
  return s.av1 ? set.av1 : set.h264;
}
