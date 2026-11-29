import type { Metadata } from 'next';
import { FacilityList, PageHeader, PlanStay } from '@/components/Blocks';
import { Collage } from '@/components/Collage';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { Spaces } from '@/components/Spaces';

export const metadata: Metadata = { title: 'Stay' };

export default function Stay() {
  return (
    <>
      <PageHeader
        label="The stay"
        title="Rooms by the sea"
        intro="Air-conditioned units with sea views, kitchenettes, and breakfast each morning."
        photo="balcony-swing"
      />

      <section className="section" aria-labelledby="includes-title">
        <div className="wrap">
          <Reveal className="sectionhead">
            <p className="label">Every stay includes</p>
            <h2 id="includes-title" className="h2">
              What&rsquo;s here for you
            </h2>
          </Reveal>
          <FacilityList />
        </div>
      </section>

      <section className="section section--sand grain" aria-labelledby="house-title">
        <div className="wrap">
          <Reveal className="sectionhead">
            <p className="label">The house</p>
            <h2 id="house-title" className="h2">
              Room by room
            </h2>
          </Reveal>
          <Spaces />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal className="split__text">
            <p className="label">Mornings</p>
            <h2 className="h2">Breakfast, and your own kitchen</h2>
            <p>
              Asian and halal breakfast options are available each morning, with room service. Every
              unit also has a fully equipped kitchenette, so you can prepare your own meals.
            </p>
          </Reveal>
          <Collage photos={['kitchenette-stove', 'sitting', 'kitchenette-fridge']} className="collage--three" />
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap split split--flip">
          <Reveal className="split__text">
            <p className="label">Days out</p>
            <h2 className="h2">Out and about</h2>
            <p>
              Diving and fishing are possible in the surroundings, and we can arrange a rental car if
              you would like to discover the area.
            </p>
          </Reveal>
          <Reveal delay={150} className="split__media">
            <Photo id="beach-fisherman" variant="print" sizes="(min-width: 960px) 46vw, 92vw" className="split__photo print--wide tilt-r" />
          </Reveal>
        </div>
      </section>

      <PlanStay />
    </>
  );
}
