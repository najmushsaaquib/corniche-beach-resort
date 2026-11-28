import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FacilityList, QuickFacts, ReserveBand, ReserveButtons, TextLink } from '@/components/Blocks';
import { Collage } from '@/components/Collage';
import { Film } from '@/components/Film';
import { HeroVideo } from '@/components/HeroVideo';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { RoomTour } from '@/components/RoomTour';
import { FILMS, GLANCE, HERO, PLACES } from '@/content/resort';

/** The print wall before the gallery link: a mix of sea, house and rooms. */
const WALL = ['sea-dusk', 'house-day', 'bedroom-bright', 'sunset-shore', 'garden-swing', 'sitout', 'house-lights'] as const;

export default function Home() {
  return (
    <>
      {/* 1. The sea, then straight to booking. */}
      <section className="hero">
        <HeroVideo />
        <div className="hero__veil" aria-hidden="true" />
        <div className="hero__text wrap">
          <h1 className="display display--hero enter">
            Corniche <em>Beach Resort</em>
          </h1>
          <p className="lede enter enter--2">{HERO.line}</p>
          <div className="enter enter--3">
            <ReserveButtons />
          </div>
        </div>
        <div className="hero__facts wrap enter enter--3">
          <QuickFacts />
        </div>
      </section>

      {/* 2. The house itself, within the first scroll. */}
      <section className="section glance" aria-labelledby="glance-title">
        <div className="wrap glance__grid">
          <Reveal className="glance__text">
            <h2 id="glance-title" className="display">
              A white house among the palms, <em>facing the sea</em>
            </h2>
            <p className="lede lede--ink">{GLANCE.body}</p>
            <TextLink href="/about">About the resort</TextLink>
          </Reveal>
          <Collage photos={GLANCE.photos} />
        </div>
        <div className="wrap">
          <Reveal className="glance__facilities">
            <FacilityList compact />
          </Reveal>
        </div>
      </section>

      {/* 3. Inside, room by room. */}
      <section className="rooms" aria-labelledby="rooms-title">
        <div className="wrap rooms__head">
          <h2 id="rooms-title" className="display">
            Inside the <em>house</em>
          </h2>
          <TextLink href="/stay">The stay</TextLink>
        </div>
        <RoomTour />
      </section>

      {/* 4. The best of where it is: the drone film, then the beach, the fort and the hills. */}
      <section className="prime" aria-labelledby="prime-title">
        <div className="prime__film">
          <Film film={FILMS.seaToDoor} variant="bare" />
          <div className="wrap prime__caption">
            <Reveal className="glass glass--dark prime__pane">
              <h2 id="prime-title" className="h2">
                From the surf <em>to the house</em>
              </h2>
              <p>{FILMS.seaToDoor.description}</p>
            </Reveal>
          </div>
        </div>

        <div className="wrap prime__places">
          <Reveal className="prime__head">
            <h2 className="display">
              Around the <em>resort</em>
            </h2>
            <TextLink href="/explore">Explore the area</TextLink>
          </Reveal>
          <div className="spots">
            {PLACES.map((p, i) => (
              <Reveal key={p.id} delay={i * 110} className={`spots__item spots__item--${i}`}>
                <Link className="spot" href={`/explore#${p.id}`}>
                  <Photo
                    id={p.photo}
                    variant={i === 0 ? 'plain' : 'print'}
                    sizes={i === 0 ? '(min-width: 960px) 64vw, 92vw' : '(min-width: 960px) 28vw, 80vw'}
                    caption={false}
                    credit={false}
                    className="spot__photo"
                  />
                  <span className="spot__text">
                    <span className="spot__where">{p.where}</span>
                    <span className="spot__name">{p.name}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. A wall of prints, then the full gallery. */}
      <section className="section section--sand-deep wall" aria-labelledby="wall-title">
        <div className="wrap">
          <Reveal className="wall__head">
            <h2 id="wall-title" className="display">
              A look <em>around</em>
            </h2>
          </Reveal>
          <div className="wall__prints">
            {WALL.map((id, i) => (
              <Reveal key={id} delay={(i % 4) * 80} className={`wall__item wall__item--${i}`}>
                <Photo id={id} variant="print" sizes="(min-width: 960px) 24vw, 46vw" />
              </Reveal>
            ))}
          </div>
          <div className="wall__cta">
            <Link className="btn btn--navy btn--big" href="/gallery">
              See the full gallery
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ReserveBand />
    </>
  );
}
