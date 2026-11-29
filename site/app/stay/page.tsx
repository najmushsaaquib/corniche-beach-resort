import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { FacilityList, PageHeader, ReserveBand } from '@/components/Blocks';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { RoomTour } from '@/components/RoomTour';
import { Collage } from '@/components/Collage';

export const metadata: Metadata = pageMeta(
  '/stay',
  'Stay',
  'Sea-view, air-conditioned rooms, kitchenettes, a garden and terrace, and homely halal breakfast by the sea.',
);

export default function Stay() {
  return (
    <>
      <PageHeader
        title="Rooms by the sea"
        intro="Air-conditioned units with sea views, kitchenettes, and breakfast each morning."
        photo="balcony-swing"
      />

      <section className="rooms rooms--page" aria-labelledby="rooms-title">
        <div className="wrap rooms__head">
          <h2 id="rooms-title" className="display">
            Room by <em>room</em>
          </h2>
        </div>
        <RoomTour />
      </section>

      <section className="section section--shell">
        <div className="wrap split split--reverse">
          <Reveal className="split__text">
            <h2 className="h2">
              Breakfast, and <em>your own kitchen</em>
            </h2>
            <p className="lede lede--ink">
              Asian and halal breakfast options are available each morning, with room service. Every
              unit also has a fully equipped kitchenette, so you can prepare your own meals.
            </p>
          </Reveal>
          <Collage
            photos={['kitchenette-stove', 'sitting', 'kitchenette-fridge']}
            className="collage--three"
          />
        </div>
      </section>

      <section className="section" aria-labelledby="facilities-title">
        <div className="wrap">
          <Reveal className="sectionhead">
            <h2 id="facilities-title" className="h2">
              Facilities
            </h2>
          </Reveal>
          <FacilityList />
        </div>
      </section>

      <section className="section section--sand-deep">
        <div className="wrap split">
          <Reveal className="split__text">
            <h2 className="h2">
              Out and <em>about</em>
            </h2>
            <p className="lede lede--ink">
              Diving and fishing are possible in the surroundings, and we can arrange a rental car
              if you would like to discover the area.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Photo
              id="beach-fisherman"
              variant="print"
              className="print--wide tilt-r"
              sizes="(min-width: 960px) 46vw, 92vw"
            />
          </Reveal>
        </div>
      </section>

      <ReserveBand />
    </>
  );
}
