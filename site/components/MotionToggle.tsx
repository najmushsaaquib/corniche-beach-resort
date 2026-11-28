'use client';

import { useEffect, useState, type RefObject } from 'react';
import { Pause, Play } from 'lucide-react';

/** Videos the visitor paused by hand; in-view autoplay leaves these alone. */
export const userPaused = new WeakSet<HTMLVideoElement>();

/** A quiet pause/play control for any silently looping video (WCAG 2.2.2). */
export function MotionToggle({ video, className }: { video: RefObject<HTMLVideoElement | null>; className?: string }) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const sync = () => setPlaying(!v.paused);
    v.addEventListener('play', sync);
    v.addEventListener('pause', sync);
    sync();
    return () => {
      v.removeEventListener('play', sync);
      v.removeEventListener('pause', sync);
    };
  }, [video]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.delete(v);
      v.play().catch(() => {});
    } else {
      userPaused.add(v);
      v.pause();
    }
  };

  return (
    <button type="button" className={['motiontoggle', className].filter(Boolean).join(' ')} onClick={toggle}>
      {playing ? <Pause size={14} strokeWidth={1.5} aria-hidden="true" /> : <Play size={14} strokeWidth={1.5} aria-hidden="true" />}
      <span>{playing ? 'Pause' : 'Play'}</span>
    </button>
  );
}
