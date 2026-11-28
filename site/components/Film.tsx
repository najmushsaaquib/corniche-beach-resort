'use client';

import { useEffect, useRef } from 'react';
import type { Film as FilmData } from '@/content/resort';
import { MotionToggle, userPaused } from './MotionToggle';

/**
 * One of the resort's films. It plays silently while on screen and pauses when it leaves
 * (unless the visitor paused it); with reduced motion it waits for the visitor to press play.
 * print: mounted like a gallery print. plain: on its own with a gold hairline.
 * bare: the screen alone, for a page that sets its own caption over it.
 */
export function Film({
  film,
  variant = 'print',
  className,
}: {
  film: FilmData;
  variant?: 'print' | 'plain' | 'bare';
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.has(video)) video.play().catch(() => {});
        if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <figure className={[variant === 'print' ? 'print print--film' : `film film--${variant}`, className].filter(Boolean).join(' ')}>
      <div className="film__screen">
        <video
          ref={ref}
          src={film.src}
          poster={film.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={film.description}
        />
        <MotionToggle video={ref} className="film__toggle" />
      </div>
      {variant !== 'bare' && (
        <figcaption>{variant === 'print' ? <span className="tag">{film.title}</span> : film.title}</figcaption>
      )}
    </figure>
  );
}
