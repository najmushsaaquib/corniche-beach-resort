import Link from 'next/link';
import { PlanStay, ReserveButtons, Reviews, TextLink } from '@/components/Blocks';
import { Collage } from '@/components/Collage';
import { Film } from '@/components/Film';
import { Hanger } from '@/components/Hanger';
import { HeroVideo } from '@/components/HeroVideo';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { Spaces } from '@/components/Spaces';
import { photoSource } from '@/lib/photo';
import { FILMS, GLANCE, HERO, PLACES, type PhotoId } from '@/content/resort';

/** The drying line near the end: a mix of sea, house and rooms. */
const LINE: PhotoId[] = [
  'sea-fence',
  'house-day',
  'terrace',
  'sunset-shore',
  'garden-swing',
  'bedroom-sea',
  'shore-road',
  'house-lights',
];

export default function Home() {
  return (
    <>
      {/* 1. The sea, the name, one invitation. */}
      <section className="hero">
        <HeroVideo />
        <div className="hero__shade" aria-hidden="true" />
        <div className="hero__text wrap">
          <p className="label label--light enter">Muzhappilangad · Kannur · Kerala</p>
          <h1 className="h1 h1--hero enter enter--2">Corniche Beach Resort</h1>
          <p className="hero__line enter enter--3">{HERO.line}</p>
          <div className="enter enter--3">
            <ReserveButtons tone="light" />
          </div>
        </div>
      </section>

      {/* 2. Where it is and what it is, in a breath. */}
      <section className="section intro" aria-labelledby="intro-title">
        <div className="wrap intro__grid">
          <Reveal className="intro__text">
            <p className="label">Welcome</p>
            <h2 id="intro-title" className="intro__statement">
              A white house among the coconut palms, in front of the longest drive-in beach in Asia.
            </h2>
            <p>{GLANCE.body}</p>
            <TextLink href="/about">Our story</TextLink>
          </Reveal>
          <div className="intro__photos">
            <img className="glow" src={photoSource('house-dusk').small} alt="" loading="lazy" decoding="async" />
            <Collage photos={GLANCE.photos} />
          </div>
        </div>
      </section>

      {/* 3. The house, one part at a time. */}
      <section className="section section--sand grain" aria-labelledby="house-title">
        <div className="wrap">
          <Reveal className="sectionhead sectionhead--split">
            <div>
              <p className="label">The house</p>
              <h2 id="house-title" className="h2">
                Inside and out
              </h2>
            </div>
            <TextLink href="/stay">Everything about the stay</TextLink>
          </Reveal>
          <Spaces />
        </div>
      </section>

      {/* 4. A breath of sea, edge to edge. */}
      <section className="breather" aria-label="The sea at sunset">
        <Photo id="sunset-palms" variant="bleed" sizes="100vw" className="breather__photo" />
        <Reveal className="breather__text wrap">
          <p>Waves, then sand you can drive along, then the palms, then the house.</p>
        </Reveal>
      </section>

      {/* 5. From the sea to the door on film, then the places nearby. */}
      <section className="section" aria-labelledby="around-title">
        <div className="wrap">
          <div className="journey">
            <Reveal className="journey__text">
              <p className="label">On film</p>
              <h2 className="h2">From the surf to your door</h2>
              <p>
                A drone&rsquo;s flight from the waves, over the sand you can drive on, across the beach
                road and the palms, to the house.
              </p>
            </Reveal>
            <Reveal className="journey__film" delay={150}>
              <Film film={FILMS.seaToDoor} className="tilt-r" />
            </Reveal>
          </div>
          <Reveal className="sectionhead sectionhead--split">
            <div>
              <p className="label">Around Muzhappilangad</p>
              <h2 id="around-title" className="h2">
                The beach, a fort and the hills
              </h2>
            </div>
            <TextLink href="/explore">Explore the area</TextLink>
          </Reveal>
          <ul className="places">
            {PLACES.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={i * 140}>
                  <Link className="place" href={`/explore#${p.id}`}>
                    <Photo id={p.photo} variant="print" credit={false} className={`place__photo ${i % 2 ? 'tilt-r' : 'tilt-l'}`} sizes="(min-width: 960px) 30vw, 78vw" />
                    <p className="label">{p.where}</p>
                    <h3 className="h4">{p.name}</h3>
                    <p className="place__text">{p.text}</p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. What guests wrote, word for word. */}
      <Reviews />

      {/* 7. The drying line, then the full gallery. */}
      <section className="section section--sand lineup" aria-labelledby="line-title">
        <div className="wrap">
          <Reveal className="sectionhead sectionhead--split">
            <div>
              <p className="label">A look around</p>
              <h2 id="line-title" className="h2">
                Pegged up to dry
              </h2>
            </div>
            <TextLink href="/gallery">The full gallery</TextLink>
          </Reveal>
        </div>
        <Hanger photos={LINE} label="A look around: photos of the resort" />
      </section>

      <PlanStay />
    </>
  );
}
