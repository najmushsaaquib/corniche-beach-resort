import { photo as getPhoto, type PhotoId } from '@/content/resort';
import { photoSource } from './photo';

/**
 * The photo viewer (components/PhotoViewer.tsx) reads everything it needs from the link
 * around each photo, so pages ship no photo list to the browser. The link's href is the
 * largest file, so without JavaScript a tap still opens the photo on its own.
 */
export function zoomLink(id: PhotoId) {
  const p = getPhoto(id);
  const src = photoSource(id);
  return {
    href: src.src,
    'data-zoom': '',
    'data-w': src.width,
    'data-h': src.height,
    'data-label': p.label,
    ...(p.credit && {
      'data-credit': `${p.credit.author}, ${p.credit.license}`,
      'data-credit-href': p.credit.source,
    }),
  };
}

export interface Slide {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  credit?: { text: string; href: string };
  /** The link the slide came from, so the page can follow along when the viewer closes. */
  element: HTMLElement;
}

/** Reads a slide back from a link made by zoomLink. */
export function slideFrom(link: HTMLAnchorElement): Slide {
  const d = link.dataset;
  return {
    src: link.getAttribute('href') ?? '',
    width: Number(d.w) || 1200,
    height: Number(d.h) || 900,
    alt: link.querySelector('img')?.alt ?? '',
    label: d.label ?? '',
    credit: d.credit ? { text: d.credit, href: d.creditHref ?? '' } : undefined,
    element: link,
  };
}

/**
 * The photos a tap should open among: those in the nearest marked group (a gallery wall,
 * a collage, a drying line), else every photo on the page; only ones actually on show, so
 * the desktop wall and the phone line never both count, nor a hidden room-tour panel.
 */
export function slidesAround(link: HTMLAnchorElement): { slides: Slide[]; index: number } {
  const scope = link.closest<HTMLElement>('[data-zoom-group]') ?? link.closest<HTMLElement>('main') ?? document.body;
  const links = Array.from(scope.querySelectorAll<HTMLAnchorElement>('a[data-zoom]')).filter(
    (a) => a === link || (!a.closest('[inert]') && shown(a)),
  );
  return { slides: links.map(slideFrom), index: Math.max(0, links.indexOf(link)) };
}

function shown(el: HTMLElement): boolean {
  if (typeof el.checkVisibility === 'function') return el.checkVisibility({ visibilityProperty: true });
  return el.offsetParent !== null;
}
