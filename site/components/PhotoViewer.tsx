'use client';

/**
 * Tap a photo to see it large. The viewer is PhotoSwipe v5 (photoswipe.com, MIT, © Dmitry
 * Semenov), used as it ships and dressed in the site's own look in styles/site.css: dusk
 * ground, the photo in a white print border, its label in Playfair italic, gold-light controls.
 * PhotoSwipe brings the phone gestures: swipe between photos, pinch and double-tap to zoom,
 * swipe down (or Esc) to close, arrow keys, a focus trap and focus returned on close.
 *
 * One listener for the whole site: any link made by zoomLink() (lib/viewer.ts) opens the
 * viewer among the photos of its group. PhotoSwipe's code loads on the first tap only. When
 * the viewer closes, the photo it ended on is told (a `viewer:settle` event), so a drying
 * line can bring that print to the centre.
 */
import { useEffect } from 'react';
import { slidesAround, type Slide } from '@/lib/viewer';
import 'photoswipe/style.css';

const icon = (paths: string) =>
  `<svg class="pswp__icn" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const ICONS = {
  close: icon('<path d="M6 6l12 12M18 6L6 18"/>'),
  // The upright bar hides while zoomed in (PhotoSwipe's own .pswp__zoom-icn-bar-v), so + turns to −.
  zoom: icon(
    '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M8.5 11h5"/><path class="pswp__zoom-icn-bar-v" d="M11 8.5v5"/>',
  ),
  play: icon(
    '<circle class="pswp__play-track" cx="12" cy="12" r="10.5"/><circle class="pswp__play-ring" cx="12" cy="12" r="10.5" pathLength="1" transform="rotate(-90 12 12)"/><path class="pswp__play-go" d="M10 8.5v7l5.5-3.5z"/><path class="pswp__play-hold" d="M10 8.5v7M14 8.5v7"/>',
  ),
  prev: icon('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
};

export function PhotoViewer() {
  useEffect(() => {
    let opening = false;

    const onClick = async (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-zoom]');
      if (!link) return;
      event.preventDefault();
      if (opening) return;
      opening = true;
      try {
        const { default: PhotoSwipe } = await import('photoswipe');
        open(PhotoSwipe, slidesAround(link));
      } finally {
        opening = false;
      }
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}

type PhotoSwipeClass = typeof import('photoswipe').default;
type Viewer = InstanceType<PhotoSwipeClass>;

/** How long each photo stays when the viewer plays through them, in ms. */
const PLAY_EVERY = 3500;

function open(PhotoSwipe: PhotoSwipeClass, { slides, index }: { slides: Slide[]; index: number }) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pswp = new PhotoSwipe({
    dataSource: slides,
    index,
    mainClass: 'pswp--corniche',
    bgOpacity: 1,
    spacing: 0.08,
    loop: false,
    showHideAnimationType: still ? 'none' : 'fade',
    showAnimationDuration: 420,
    hideAnimationDuration: 320,
    zoomAnimationDuration: still ? 0 : 360,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    // Room around the photo for its border, the controls above and the caption below.
    paddingFn: (viewport) =>
      viewport.x < 700
        ? { top: 72, bottom: 100, left: 18, right: 18 }
        : { top: 76, bottom: 116, left: 96, right: 96 },
    closeSVG: ICONS.close,
    zoomSVG: ICONS.zoom,
    arrowPrevSVG: ICONS.prev,
    // PhotoSwipe mirrors the previous arrow to make the next one.
    arrowNextSVG: ICONS.prev,
    closeTitle: 'Close',
    zoomTitle: 'Zoom in',
    arrowPrevTitle: 'Previous photo',
    arrowNextTitle: 'Next photo',
    indexIndicatorSep: ' / ',
    errorMsg: 'This photo didn’t load. Please try again in a moment.',
  });

  pswp.on('uiRegister', () => {
    pswp.ui?.registerElement(playButton(pswp));
    pswp.ui?.registerElement({
      name: 'caption',
      order: 9,
      isButton: false,
      appendTo: 'root',
      onInit: (el) => {
        el.classList.add('pswp__hide-on-close');
        el.setAttribute('aria-live', 'polite');
        const render = () => {
          const slide = pswp.currSlide?.data as Partial<Slide> | undefined;
          el.replaceChildren();
          if (!slide?.label) return;
          const label = document.createElement('p');
          label.className = 'pswp__label';
          label.textContent = slide.label;
          el.append(label);
          if (slide.credit) {
            const credit = document.createElement('a');
            credit.className = 'pswp__credit';
            credit.href = slide.credit.href;
            credit.target = '_blank';
            credit.rel = 'noopener';
            credit.textContent = `Photo: ${slide.credit.text}`;
            el.append(credit);
          }
        };
        pswp.on('change', render);
        render();
      },
    });
  });

  // The zoom button says what it will do next.
  pswp.on('zoomPanUpdate', () => {
    const slide = pswp.currSlide;
    const button = pswp.element?.querySelector('.pswp__button--zoom');
    if (!slide || !button) return;
    const zoomedIn = slide.currZoomLevel > slide.zoomLevels.initial + 0.01;
    button.setAttribute('title', zoomedIn ? 'Zoom out' : 'Zoom in');
    button.setAttribute('aria-label', zoomedIn ? 'Zoom out' : 'Zoom in');
  });

  pswp.on('close', () => {
    const slide = pswp.currSlide?.data as Partial<Slide> | undefined;
    slide?.element?.dispatchEvent(new CustomEvent('viewer:settle', { bubbles: true }));
  });

  pswp.init();
}

/**
 * Play: the viewer moves on by itself every few seconds, back to the first photo after the
 * last, while a thin gold ring fills around the button to show the time left. Any touch on
 * the photo, or a zoom, hands control back.
 */
function playButton(pswp: Viewer) {
  return {
    name: 'play',
    order: 8,
    isButton: true,
    title: 'Play the photos',
    html: ICONS.play,
    onInit: (el: HTMLElement) => {
      let timer = 0;
      const playing = () => el.classList.contains('is-playing');
      const restartRing = () => {
        el.classList.remove('is-ticking');
        void el.offsetWidth; // restart the ring's fill
        el.classList.add('is-ticking');
      };
      const schedule = () => {
        window.clearTimeout(timer);
        restartRing();
        timer = window.setTimeout(() => {
          if (pswp.currIndex >= pswp.getNumItems() - 1) pswp.goTo(0);
          else pswp.next();
        }, PLAY_EVERY);
      };
      const stop = () => {
        window.clearTimeout(timer);
        el.classList.remove('is-playing', 'is-ticking');
        el.setAttribute('title', 'Play the photos');
        el.setAttribute('aria-label', 'Play the photos');
      };
      const start = () => {
        el.classList.add('is-playing');
        el.setAttribute('title', 'Pause');
        el.setAttribute('aria-label', 'Pause');
        pswp.currSlide?.zoomTo(pswp.currSlide.zoomLevels.initial, undefined, 0);
        schedule();
      };
      el.addEventListener('click', () => (playing() ? stop() : start()));
      pswp.on('change', () => playing() && schedule());
      pswp.on('pointerDown', stop);
      pswp.on('zoomPanUpdate', () => {
        const s = pswp.currSlide;
        if (playing() && s && s.currZoomLevel > s.zoomLevels.initial + 0.01) stop();
      });
      pswp.on('destroy', () => window.clearTimeout(timer));
    },
  };
}
