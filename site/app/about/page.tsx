import type { Metadata } from 'next';
import { GettingHere, PageHeader, PlanStay, Reviews, TextLink } from '@/components/Blocks';
import { Collage } from '@/components/Collage';
import { Film } from '@/components/Film';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { FILMS, WELCOME } from '@/content/resort';

export const metadata: Metadata = { title: 'About' };

export default function About() {
  return (
    <>
      <PageHeader label="Our story" title="A holiday home by the sea" intro={WELCOME.body} photo="house-dusk" />

      <section className="section">
        <div className="wrap split">
          <Reveal className="split__text">
            <p className="label">The place</p>
            <h2 className="h2">In front of the drive-in beach</h2>
            <p>
              The resort faces Muzhappilangad Drive-in Beach, considered the longest drive-in beach in
              Asia and featured among the top six beaches for driving in the world.
            </p>
            <GettingHere />
            <TextLink href="/explore">Explore the area</TextLink>
          </Reveal>
          <Reveal delay={150} className="split__media">
            <Photo id="sunset-shore" variant="print" sizes="(min-width: 960px) 44vw, 92vw" className="split__photo split__photo--tall tilt-l" />
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap split split--flip">
          <Reveal className="split__text">
            <p className="label">The grounds</p>
            <h2 className="h2">A garden, a terrace, and quiet</h2>
            <p>
              A lawn with a thatched gazebo and garden swings, a terrace and balconies that look over
              the palms to the sea, and room service for your convenience.
            </p>
            <TextLink href="/stay">The stay</TextLink>
          </Reveal>
          <Collage photos={['garden-gazebo', 'sitout', 'garden-swing', 'house-day']} className="collage--four" />
        </div>
      </section>

      <section className="section" aria-labelledby="films-title">
        <div className="wrap">
          <Reveal className="sectionhead">
            <p className="label">Films</p>
            <h2 id="films-title" className="h2">
              See it for yourself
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

      <Reviews />
      <PlanStay />
    </>
  );
}
