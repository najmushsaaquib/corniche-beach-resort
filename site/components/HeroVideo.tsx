'use client';

import { useEffect, useRef } from 'react';
import { FILMS } from '@/content/resort';
import { pickHero } from '@/lib/film';
import { MotionToggle } from './MotionToggle';

/**
 * The opening loop: clear water meeting sand from above, a 13 s loop with no visible seam.
 * lib/film.ts picks the file for the screen and connection; reduced motion,
 * Save-Data and 2G keep the still.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // The film fades up over its own still once it is really playing, never a hard cut.
    const shown = () => video.classList.add('is-playing');
    video.addEventListener('playing', shown, { once: true });
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    const film = FILMS.hero;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const screen = {
      width: window.innerWidth,
      height: window.innerHeight,
      dpr: window.devicePixelRatio || 1,
      saveData: connection?.saveData,
      effectiveType: connection?.effectiveType,
      av1: video.canPlayType('video/mp4; codecs="av01.0.08M.08"') === 'probably',
      hevc: video.canPlayType('video/mp4; codecs="hvc1.1.6.L120.90"') !== '',
    };
    // Reduced motion, Save-Data and 2G keep the still until the visitor presses Play, and
    // then get the lightest file (preload="none": nothing loads before that).
    const light =
      screen.saveData || screen.effectiveType === '2g' || screen.effectiveType === 'slow-2g';
    video.src =
      pickHero(film.files, {
        ...screen,
        reducedMotion: false,
        saveData: false,
        effectiveType: light ? '3g' : screen.effectiveType,
      }) ?? '';
    if (pickHero(film.files, { ...screen, reducedMotion })) video.play().catch(() => {});
    return () => video.removeEventListener('playing', shown);
  }, []);

  return (
    <>
      <video
        ref={ref}
        className="hero__video"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <MotionToggle video={ref} className="hero__toggle" />
    </>
  );
}
