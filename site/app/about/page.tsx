import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { GettingHere, ReserveBand, Reviews, TextLink } from '@/components/Blocks';
import { Collage } from '@/components/Collage';
import { Film } from '@/components/Film';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { FILMS, WELCOME } from '@/content/resort';

export const metadata: Metadata = pageMeta(
  '/about',
  'About',
  'The story of a quiet white house among the palms, facing the sea on Muzhappilangad Drive-in Beach.',
);

export default function About() {
  return (
    <>
      <section className="pagehead">
        <Photo
          id="house-dusk"
          sizes="100vw"
          variant="bleed"
          className="pagehead__photo pagehead__photo--high"
          priority
        />
        <div className="pagehead__text wrap">
          <h1 className="display enter">A holiday home by the sea</h1>
          <p className="lede enter enter--2">{WELCOME.body}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal className="split__text">
            <h2 className="h2">
              In front of the <em>drive-in beach</em>
            </h2>
            <p className="lede lede--ink">
              The resort faces Muzhappilangad Drive-in Beach, considered the longest drive-in beach
              in Asia and featured among the top six beaches for driving in the world.
            </p>
            <GettingHere />
            <TextLink href="/explore">Explore the area</TextLink>
          </Reveal>
          <Reveal delay={120}>
            <Photo
              id="sunset-shore"
              variant="print"
              sizes="(min-width: 960px) 40vw, 92vw"
              className="portrait tilt-l"
            />
          </Reveal>
        </div>
      </section>

      <section className="section section--shell">
        <div className="wrap split split--reverse">
          <Reveal className="split__text">
            <h2 className="h2">
              A garden, a terrace, <em>and quiet</em>
            </h2>
            <p className="lede lede--ink">
              A lawn with a thatched gazebo and garden swings, a terrace and balconies that look
              over the palms to the sea, and room service for your convenience.
            </p>
            <TextLink href="/stay">The stay</TextLink>
          </Reveal>
          <Collage
            photos={['garden-gazebo', 'sitout', 'garden-swing', 'house-day']}
            className="collage--four"
          />
        </div>
      </section>

      <section className="section section--sand-deep" aria-labelledby="films-title">
        <div className="wrap">
          <Reveal className="sectionhead">
            <h2 id="films-title" className="h2">
              See it for yourself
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

      <Reviews tone="sand" />

      <ReserveBand />
    </>
  );
}
