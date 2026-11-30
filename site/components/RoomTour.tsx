'use client';

// The tabs pattern is ported from ../mihrab-ummah (packages/web/components/ui/Tabs.tsx).
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { TOUR } from '@/content/resort';
import { photoSource } from '@/lib/photo';
import { nextTab } from '@/lib/tabs';
import { Hanger } from './Hanger';
import { TourIcon } from './TourIcon';
import { Photo } from './Photo';

/**
 * The house room by room: one tab per part of it, each a spread of prints (pegged to a
 * drying line on phones). Behind it, the chosen room's first photo is blurred into a soft
 * wash, so the section takes on the colour of the room on show. Keys follow the ARIA tabs
 * pattern: Tab enters the selected tab, arrows, Home and End move and select.
 * All panels share one grid cell and crossfade, so the section keeps the height of the
 * tallest and never jumps; the hidden ones are inert, invisible and out of the
 * accessibility tree, but laid out, so their photos have loaded before they are chosen.
 */
export function RoomTour() {
  const [shown, setShown] = useState(TOUR[0].key);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const row = useRef<HTMLDivElement>(null);
  const [hovers, setHovers] = useState(() => TOUR.map(() => 0));

  // On phones the tab row scrolls: each edge fades only while there is more beyond it.
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const mark = () => {
      el.dataset.more = [
        el.scrollLeft > 4 ? 'start' : '',
        el.scrollLeft + el.clientWidth < el.scrollWidth - 4 ? 'end' : '',
      ].join(' ');
    };
    mark();
    el.addEventListener('scroll', mark, { passive: true });
    window.addEventListener('resize', mark);
    return () => {
      el.removeEventListener('scroll', mark);
      window.removeEventListener('resize', mark);
    };
  }, []);

  // When a tab is chosen, slide the row so it sits in the middle: the one before shows on
  // the left and the next ones on the right, so there is no need to scroll the row by hand.
  // Only the row scrolls, never the page.
  useEffect(() => {
    const el = row.current;
    const tab = tabs.current[TOUR.findIndex((room) => room.key === shown)];
    if (!el || !tab || el.scrollWidth <= el.clientWidth) return;
    const left = tab.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: left - (el.clientWidth - tab.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' });
  }, [shown]);

  const onKey = (event: KeyboardEvent, at: number) => {
    const to = nextTab(event.key, at, TOUR.length);
    if (to === null) return;
    event.preventDefault();
    setShown(TOUR[to].key);
    tabs.current[to]?.focus();
  };

  return (
    <div className="tour">
      <div className="tour__ambient" aria-hidden="true">
        {TOUR.map((room) => (
          <img
            key={room.key}
            src={photoSource(room.photos[0]).small}
            alt=""
            loading="lazy"
            decoding="async"
            className={room.key === shown ? 'is-shown' : undefined}
          />
        ))}
      </div>

      <div className="wrap tour__inner">
        <div ref={row} className="tour__tabs" role="tablist" aria-label="Parts of the house">
          {TOUR.map((room, at) => (
            <button
              key={room.key}
              ref={(el) => {
                tabs.current[at] = el;
              }}
              id={`${id}-tab-${room.key}`}
              type="button"
              role="tab"
              className="tour__tab"
              aria-selected={room.key === shown}
              aria-controls={`${id}-panel-${room.key}`}
              tabIndex={room.key === shown ? 0 : -1}
              onClick={() => setShown(room.key)}
              onMouseEnter={() => setHovers((h) => h.map((n, i) => (i === at ? n + 1 : n)))}
              onKeyDown={(event) => onKey(event, at)}
            >
              <TourIcon name={room.icon} active={room.key === shown} hover={hovers[at]} />
              <span>{room.title}</span>
            </button>
          ))}
        </div>

        <div className="tour__panels">
        {TOUR.map((room) => (
          <div
            key={room.key}
            id={`${id}-panel-${room.key}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${room.key}`}
            inert={room.key !== shown}
            className={`tour__panel${room.key === shown ? ' is-shown' : ''}`}
          >
            <p className="tour__text">{room.text}</p>
            <Hanger
              className={`tour__spread tour__spread--${Math.min(room.photos.length, 6)}`}
              label={`${room.title}: photos`}
              photos={room.photos}
            >
              {room.photos.map((pid, i) => (
                <Photo
                  key={pid}
                  id={pid}
                  variant="print"
                  className={`tour__print tour__print--${i}`}
                  sizes={i === 0 ? '(min-width: 960px) 46vw, 80vw' : '(min-width: 960px) 24vw, 80vw'}
                />
              ))}
            </Hanger>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}
