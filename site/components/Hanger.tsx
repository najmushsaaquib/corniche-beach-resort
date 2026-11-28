'use client';

import { useEffect, useRef, type ReactNode, type RefObject } from 'react';

/**
 * Prints pegged to a drying line, like a darkroom. On phones the strip scrolls sideways and
 * each print swings on its peg in the direction of the swipe, then settles back; on wider
 * screens the same element is whatever grid its className lays out, and nothing moves.
 * The line, the pegs and the sway are all CSS (.hanger); this only feeds it --swing.
 */
export function useSwing(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let last = el.scrollLeft;
    let settle = 0;
    const onScroll = () => {
      const delta = el.scrollLeft - last;
      last = el.scrollLeft;
      // Prints trail the swipe: moving the strip left swings their lower edge right.
      const swing = Math.max(-6, Math.min(6, -delta * 0.32));
      el.style.setProperty('--swing', `${swing.toFixed(2)}deg`);
      window.clearTimeout(settle);
      settle = window.setTimeout(() => el.style.setProperty('--swing', '0deg'), 90);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.clearTimeout(settle);
    };
  }, [ref]);
}

export function Hanger({ className, label, children }: { className?: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useSwing(ref);
  return (
    <div ref={ref} className={['hanger', className].filter(Boolean).join(' ')} role="group" aria-label={label}>
      {children}
    </div>
  );
}
