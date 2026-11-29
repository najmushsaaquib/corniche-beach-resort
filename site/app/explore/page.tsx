import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { PageHeader, ReserveBand } from '@/components/Blocks';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { PLACES } from '@/content/resort';

export const metadata: Metadata = pageMeta(
  '/explore',
  'Explore',
  'Muzhappilangad Drive-in Beach at the door, Fort St. Angelo and Pythal Mala nearby: the best of Kannur from a quiet base.',
);

export default function Explore() {
  return (
    <>
      <PageHeader
        title="Around Muzhappilangad"
        intro="A drive-in beach at the gate, a Portuguese fort, and a hill station in the clouds."
        photo="beach-sunset"
      />

      {PLACES.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          className={`section${i % 2 ? ' section--shell' : ''}${p.id === 'beach' ? ' grain' : ''}`}
          aria-labelledby={`${p.id}-title`}
        >
          <div className={`wrap split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__text">
              <h2 id={`${p.id}-title`} className="h2">
                {p.name}
              </h2>
              <p className="where">{p.where}</p>
              <p className="lede lede--ink">{p.text}</p>
            </Reveal>
            <Reveal delay={120} className={p.id === 'fort' ? 'pair' : undefined}>
              {p.id === 'beach' && (
                <Photo
                  id="beach-drive"
                  variant="print"
                  className="print--wide tilt-r"
                  sizes="(min-width: 960px) 52vw, 92vw"
                />
              )}
              {p.id === 'fort' && (
                <>
                  <Photo
                    id="fort-walls"
                    variant="print"
                    className="tilt-l"
                    sizes="(min-width: 960px) 30vw, 92vw"
                  />
                  <Photo
                    id="fort-corridor"
                    variant="print"
                    className="tilt-r"
                    sizes="(min-width: 960px) 22vw, 70vw"
                  />
                </>
              )}
              {p.id === 'pythal' && (
                <Photo
                  id="pythal-ridge"
                  variant="print"
                  className="print--wide tilt-l"
                  sizes="(min-width: 960px) 52vw, 92vw"
                />
              )}
            </Reveal>
          </div>
        </section>
      ))}

      <ReserveBand />
    </>
  );
}
