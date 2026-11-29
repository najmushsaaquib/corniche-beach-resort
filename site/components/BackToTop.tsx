'use client';

import { useEffect } from 'react';

/**
 * A tap on a link to the page you're already on (the logo, Home, the menu, the footer)
 * glides back to the top instead of doing nothing. One listener, in the capture phase, so
 * it runs before Next's Link; the Link's own onClick (closing the menu) still runs.
 */
export function BackToTop() {
  useEffect(() => {
    const here = (path: string) => path.replace(/\/$/, '') || '/';
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || a.target === '_blank') return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.hash || here(url.pathname) !== here(location.pathname)) return;
      e.preventDefault();
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // After the menu (if open) has closed and released the page's scroll.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })),
      );
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
