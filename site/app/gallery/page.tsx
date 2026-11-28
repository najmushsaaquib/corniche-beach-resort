import type { Metadata } from 'next';
import { PageHeader, ReserveBand } from '@/components/Blocks';
import { Film } from '@/components/Film';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { FILMS, GALLERY } from '@/content/resort';
import { widePrints } from '@/lib/photo';

export const metadata: Metadata = { title: 'Gallery' };

export default function Gallery() {
  return (
    <>
      <PageHeader title="Gallery" intro="The sea, the house and garden, and the rooms, as they are." photo="sunset-palms" />

      <section className="section section--sand-deep" aria-labelledby="films-title">
        <div className="wrap">
          <Reveal className="sectionhead">
            <h2 id="films-title" className="h2">
              Films
            </h2>
          </Reveal>
          <div className="films">
            <Reveal>
              <Film film={FILMS.seaToDoor} />
            </Reveal>
            <Reveal delay={120}>
              <Film film={FILMS.balcony} />
            </Reveal>
          </div>
        </div>
      </section>

      {GALLERY.map((group, gi) => (
        <section
          key={group.title}
          className={`section${gi % 2 ? ' section--sand-deep' : ''}`}
          aria-labelledby={`g-${gi}`}
        >
          <div className="wrap">
            <Reveal className="sectionhead">
              <h2 id={`g-${gi}`} className="h2">
                {group.title}
              </h2>
            </Reveal>
            <div className="prints">
              {group.photos.map((id, i) => {
                const wide = widePrints(group.photos).has(id);
                return (
                  <Reveal key={id} delay={(i % 4) * 70} className={wide ? 'is-wide' : undefined}>
                    <Photo
                      id={id}
                      variant="print"
                      sizes={wide ? '(min-width: 1100px) 44vw, 92vw' : '(min-width: 1100px) 22vw, 46vw'}
                      className={i % 3 === 0 ? 'tilt-l' : i % 3 === 2 ? 'tilt-r' : undefined}
                    />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <ReserveBand />
    </>
  );
}
