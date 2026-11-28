'use client';

import { useEffect, useRef } from 'react';
import { FILMS } from '@/content/resort';
import { MotionToggle } from './MotionToggle';

/** The opening loop: waves on sand from above. Phones get the lighter file; reduced motion gets the still. */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.src = window.matchMedia('(max-width: 800px)').matches ? FILMS.hero.srcSmall : FILMS.hero.src;
    // With reduced motion the still stays until the visitor presses Play.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
  }, []);

  return (
    <>
      <video
        ref={ref}
        className="hero__video"
        poster={FILMS.hero.poster}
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
