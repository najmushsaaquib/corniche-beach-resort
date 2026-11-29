import type { Metadata } from 'next';
import { PageHeader, PlanStay } from '@/components/Blocks';
import { Film } from '@/components/Film';
import { Hanger } from '@/components/Hanger';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { FILMS, GALLERY } from '@/content/resort';

export const metadata: Metadata = { title: 'Gallery' };

/**
 * Each group is a calm grid on wide screens and a drying line on phones. Both are in the
 * page and CSS shows one; the hidden one's lazy images are never fetched.
 */
export default function Gallery() {
  return (
    <>
      <PageHeader
        label="Gallery"
        title="As it is"
        intro="The sea, the house and garden, and the rooms, as they are."
        photo="sunset-palms"
      />

      {GALLERY.map((group, gi) => (
        <section key={group.title} className={`section${gi % 2 ? ' section--sand' : ''}`} aria-labelledby={`g-${gi}`}>
          <div className="wrap">
            <Reveal className="sectionhead">
              <p className="label">
                {String(gi + 1).padStart(2, '0')} · {group.photos.length} photos
              </p>
              <h2 id={`g-${gi}`} className="h2">
                {group.title}
              </h2>
            </Reveal>
            <div className="mosaic">
              {group.photos.map((id, i) => (
                <Photo
                  key={id}
                  id={id}
                  variant="print"
                  className={`mosaic__item ${['tilt-l', '', 'tilt-r'][i % 3]}`}
                  sizes="(min-width: 1100px) 30vw, 46vw"
                />
              ))}
            </div>
          </div>
          <div className="mosaic-line">
            <Hanger photos={group.photos} label={`${group.title}: photos`} />
          </div>
        </section>
      ))}

      <section className="section section--sand" aria-labelledby="films-title">
        <div className="wrap">
          <Reveal className="sectionhead">
            <p className="label">Films</p>
            <h2 id="films-title" className="h2">
              In motion
            </h2>
          </Reveal>
          <div className="films">
            <Reveal>
              <Film film={FILMS.seaToDoor} className="tilt-l" />
            </Reveal>
            <Reveal delay={140}>
              <Film film={FILMS.balcony} className="tilt-r" />
            </Reveal>
          </div>
        </div>
      </section>

      <PlanStay />
    </>
  );
}
