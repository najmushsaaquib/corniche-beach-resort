'use client';

// The tabs pattern is ported from ../mihrab-ummah (packages/web/components/ui/Tabs.tsx).
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { TOUR } from '@/content/resort';
import { photoSource } from '@/lib/photo';
import { nextTab } from '@/lib/tabs';
import { Icon } from './Icons';
import { Photo } from './Photo';

/**
 * The house room by room: one tab per part of it, each a spread of pinned prints. Behind it,
 * the chosen room's first photo is blurred into a warm wash, so the section takes on the
 * colour of the room on show. Keys follow the ARIA tabs pattern: Tab enters the selected tab,
 * arrows, Home and End move and select. Every panel is in the page, so a tap costs nothing.
 */
export function RoomTour() {
  const [shown, setShown] = useState(TOUR[0].key);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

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
        <div className="tour__tabs" role="tablist" aria-label="Parts of the house">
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
              onKeyDown={(event) => onKey(event, at)}
            >
              <Icon name={room.icon} size={24} />
              <span>{room.title}</span>
            </button>
          ))}
        </div>

        {TOUR.map((room) => (
          <div
            key={room.key}
            id={`${id}-panel-${room.key}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${room.key}`}
            hidden={room.key !== shown}
            className="tour__panel"
          >
            <p className="tour__text">{room.text}</p>
            <div className={`tour__spread tour__spread--${Math.min(room.photos.length, 5)}`}>
              {room.photos.map((pid, i) => (
                <Photo
                  key={pid}
                  id={pid}
                  variant="print"
                  className={`tour__print tour__print--${i}`}
                  sizes={i === 0 ? '(min-width: 960px) 46vw, 80vw' : '(min-width: 960px) 24vw, 80vw'}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
