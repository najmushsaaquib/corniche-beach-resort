/**
 * Which hero film a visitor gets. The phone held upright gets its own tall cut of the
 * film (cropped from the 1080p source, so it is sharp at its own size and lighter than a
 * landscape file); wider screens get 1080p (1440p on large sharp screens, where a film has
 * one), or 720p when the screen or connection is modest.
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
  /** HEVC in MP4 (hvc1): Safari on iPhone and Mac. */
  hevc?: boolean;
}

/** One cut of the film: AV1 (Chrome, Android), HEVC where offered (Safari, iPhone), H.264 for the rest. */
export interface FilmCut {
  av1: string;
  hevc?: string;
  h264: string;
}

export interface HeroFiles {
  tall: FilmCut;
  wide: FilmCut;
  wideSmall: FilmCut;
  /** Optional 1440p, for large sharp screens on a fast connection. */
  wideLarge?: FilmCut;
}

export function pickHero(files: HeroFiles, s: Screen): string | null {
  if (s.reducedMotion || s.saveData) return null;
  if (s.effectiveType === 'slow-2g' || s.effectiveType === '2g') return null;
  const slow = s.effectiveType === '3g';
  const set =
    s.height > s.width
      ? files.tall
      : !slow && files.wideLarge && s.width * s.dpr > 2600
        ? files.wideLarge
        : !slow && s.width * s.dpr > 1400
          ? files.wide
          : files.wideSmall;
  if (s.av1) return set.av1;
  if (s.hevc && set.hevc) return set.hevc;
  return set.h264;
}
