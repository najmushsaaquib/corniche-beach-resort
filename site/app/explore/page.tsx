import type { Metadata } from 'next';
import { PageHeader, PlanStay } from '@/components/Blocks';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { PLACES } from '@/content/resort';

export const metadata: Metadata = { title: 'Explore' };

export default function Explore() {
  return (
    <>
      <PageHeader
        label="Explore"
        title="Around Muzhappilangad"
        intro="A drive-in beach at the gate, a Portuguese fort, and a hill station in the clouds."
        photo="beach-sunset"
      />

      {PLACES.map((p, i) => (
        <section key={p.id} id={p.id} className={`section${i % 2 ? ' section--sand' : ''}`} aria-labelledby={`${p.id}-title`}>
          <div className={`wrap split${i % 2 ? ' split--flip' : ''}`}>
            <Reveal className="split__text">
              <p className="label">{p.where}</p>
              <h2 id={`${p.id}-title`} className="h2">
                {p.name}
              </h2>
              <p>{p.text}</p>
            </Reveal>
            <Reveal delay={150} className={`split__media${p.id === 'fort' ? ' pair' : ''}`}>
              {p.id === 'beach' && <Photo id="beach-drive" variant="print" className="split__photo print--wide tilt-r" sizes="(min-width: 960px) 46vw, 92vw" />}
              {p.id === 'fort' && (
                <>
                  <Photo id="fort-walls" variant="print" className="pair__a tilt-l" sizes="(min-width: 960px) 26vw, 60vw" />
                  <Photo id="fort-corridor" variant="print" className="pair__b tilt-r" sizes="(min-width: 960px) 20vw, 46vw" />
                </>
              )}
              {p.id === 'pythal' && <Photo id="pythal-ridge" variant="print" className="split__photo print--wide tilt-l" sizes="(min-width: 960px) 46vw, 92vw" />}
            </Reveal>
          </div>
        </section>
      ))}

      <PlanStay />
    </>
  );
}
