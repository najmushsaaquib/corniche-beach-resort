import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FacilityList, QuickFacts, ReserveBand, ReserveButtons, Reviews, TextLink } from '@/components/Blocks';
import { Collage } from '@/components/Collage';
import { Film } from '@/components/Film';
import { Hanger } from '@/components/Hanger';
import { HeroVideo } from '@/components/HeroVideo';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { RoomTour } from '@/components/RoomTour';
import { SandBits, ShoreEdge } from '@/components/Shore';
import { FILMS, GLANCE, HERO, PLACES } from '@/content/resort';

/** The print wall before the gallery link: a mix of sea, house and rooms. */
const WALL = ['sea-fence', 'house-day', 'terrace', 'sunset-shore', 'garden-swing', 'shore-road', 'house-lights'] as const;

export default function Home() {
  return (
    <>
      {/* 1. The sea, then straight to booking. */}
      <section className="hero">
        <HeroVideo />
        <div className="hero__veil" aria-hidden="true" />
        {/* The sea ends in the surf's edge, just below the first screen. */}
        <ShoreEdge className="hero__shore" />
        <div className="hero__text wrap">
          <h1 className="display display--hero enter">
            Corniche <em>Beach Resort</em>
          </h1>
          <p className="lede enter enter--2">{HERO.line}</p>
        </div>
        {/* Phones read the facts, then the two ways to reach us at the very bottom; wider
            screens keep the buttons under the line and the facts beneath (CSS order). */}
        <div className="hero__facts wrap enter enter--3">
          <QuickFacts />
        </div>
        <div className="hero__actions wrap enter enter--3">
          <ReserveButtons />
        </div>
      </section>

      {/* 2. The house itself, within the first scroll. */}
      <section className="section glance" aria-labelledby="glance-title">
        <SandBits className="glance__sandbits" />
        <div className="wrap glance__grid">
          <Reveal className="glance__text">
            <h2 id="glance-title" className="display">
              A white house among the palms, <em>facing the sea</em>
            </h2>
            <p className="lede lede--ink">{GLANCE.body}</p>
            <TextLink href="/about">Our story</TextLink>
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
          <TextLink href="/stay">Everything about the stay</TextLink>
        </div>
        <RoomTour />
      </section>

      {/* 4. The best of where it is: the drone film as a mounted print (it is a small file, so
          it is never blown up past what it holds), then the beach, the fort and the hills. */}
      <section className="prime grain" aria-labelledby="prime-title">
        <div className="wrap prime__intro">
          <Reveal className="prime__text">
            <h2 id="prime-title" className="display">
              From the surf <em>to your door</em>
            </h2>
            <p className="lede lede--ink">
              Waves, then sand you can drive along, then the beach road, the palms and the house. That is
              the whole journey from the sea to your room.
            </p>
          </Reveal>
          <Reveal className="prime__film" delay={120}>
            <Film film={FILMS.seaToDoor} className="tilt-r" />
          </Reveal>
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
                    zoom={false}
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

      {/* 5. A wall of prints (a drying line on phones), then the full gallery. */}
      <section className="section section--sand-deep wall" aria-labelledby="wall-title">
        <div className="wrap">
          <Reveal className="wall__head">
            <h2 id="wall-title" className="display">
              A look <em>around</em>
            </h2>
          </Reveal>
          <Hanger className="wall__prints" label="A look around: photos" photos={[...WALL]}>
            {WALL.map((id, i) => (
              <div key={id} className={`wall__item wall__item--${i}`}>
                <Photo id={id} variant="print" sizes="(min-width: 960px) 24vw, 72vw" />
              </div>
            ))}
          </Hanger>
          <div className="wall__cta">
            <Link className="btn btn--navy btn--big" href="/gallery">
              See the full gallery
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. What guests wrote, word for word: the most reading, so it comes last. */}
      <Reviews />

      <ReserveBand />
    </>
  );
}
