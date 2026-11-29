import { TOUR } from '@/content/resort';
import { photoSource } from '@/lib/photo';
import { Collage } from './Collage';
import { Reveal } from './Reveal';

/**
 * The house, one part at a time: a short note beside three prints laid loosely over one
 * another. Behind the prints, the part's first photo is blurred into a soft glow of its
 * own colours, so each row carries the warmth of the room it shows.
 */
export function Spaces() {
  return (
    <div className="spaces">
      {TOUR.map((room, i) => (
        <article key={room.key} className={`space${i % 2 ? ' space--flip' : ''}`}>
          <Reveal className="space__text">
            <p className="label">
              {String(i + 1).padStart(2, '0')} · {room.title}
            </p>
            <h3 className="h3">{room.heading}</h3>
            <p>{room.text}</p>
          </Reveal>
          <div className="space__photos">
            <img className="glow" src={photoSource(room.photos[0]).small} alt="" loading="lazy" decoding="async" />
            <Collage photos={room.photos.slice(0, 3)} className="collage--three" />
          </div>
        </article>
      ))}
    </div>
  );
}
