'use client';

import { useEffect, useRef } from 'react';
import { FILMS } from '@/content/resort';
import { pickHero } from '@/lib/film';
import { MotionToggle, userPaused } from './MotionToggle';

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
    const portrait = window.innerHeight > window.innerWidth;
    let cancelled = false;
    let autoplay = false;
    let seen: IntersectionObserver | undefined;

    // Only formats the device decodes in hardware: software AV1 on a phone without an AV1 chip is
    // what makes a page feel heavy. Where the browser can't say, fall back to canPlayType.
    const decodes = async (codecs: string) => {
      const type = `video/mp4; codecs="${codecs}"`;
      if (!video.canPlayType(type)) return false;
      if (!navigator.mediaCapabilities?.decodingInfo) return true;
      try {
        const info = await navigator.mediaCapabilities.decodingInfo({
          type: 'file',
          video: {
            contentType: type,
            width: portrait ? 1080 : 1920,
            height: portrait ? 1920 : 1080,
            bitrate: 2_000_000,
            framerate: 24,
          },
        });
        return info.supported && info.powerEfficient;
      } catch {
        return true;
      }
    };

    void (async () => {
      const [av1, hevc] = await Promise.all([decodes('av01.0.08M.08'), decodes('hvc1.1.6.L120.90')]);
      if (cancelled) return;
      const screen = {
        width: window.innerWidth,
        height: window.innerHeight,
        dpr: window.devicePixelRatio || 1,
        saveData: connection?.saveData,
        effectiveType: connection?.effectiveType,
        av1,
        hevc,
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
      autoplay = pickHero(film.files, { ...screen, reducedMotion }) !== null;
      if (autoplay) video.play().catch(() => {});
      // Rest the film while it is scrolled away; pick it up again on return, unless the visitor
      // paused it.
      seen = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) {
          if (!video.paused) video.pause();
        } else if (autoplay && !userPaused.has(video)) {
          video.play().catch(() => {});
        }
      });
      seen.observe(video);
    })();

    return () => {
      cancelled = true;
      seen?.disconnect();
      video.removeEventListener('playing', shown);
    };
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
