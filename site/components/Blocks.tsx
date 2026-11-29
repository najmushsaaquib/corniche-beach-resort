import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT, FACILITIES, GETTING_HERE, QUICK_FACTS, REVIEWS, credits, type PhotoId } from '@/content/resort';
import { photoSource } from '@/lib/photo';
import { FooterNav } from './FooterNav';
import { Icon } from './Icons';
import { Photo } from './Photo';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

/** The opening of every inner page: a full-bleed photo with the page title over a soft veil. */
export function PageHeader({ title, intro, photo }: { title: string; intro: string; photo: PhotoId }) {
  return (
    <section className="pagehead">
      <Photo id={photo} sizes="100vw" variant="bleed" className="pagehead__photo" priority />
      <div className="pagehead__text wrap">
        <h1 className="display enter">{title}</h1>
        <p className="lede enter enter--2">{intro}</p>
      </div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="textlink" href={href}>
      {children}
      <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
    </Link>
  );
}

export function ReserveButtons({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <div className="actions">
      <a
        className={`btn btn--solid${tone === 'light' ? ' btn--navy' : ''}`}
        href={CONTACT.whatsapp}
        target="_blank"
        rel="noopener"
      >
        <WhatsAppIcon size={18} />
        Ask about dates
      </a>
      <a className="btn btn--line btn--call" href={CONTACT.tel} aria-label={`Call ${CONTACT.phoneDisplay}`}>
        <Phone size={17} strokeWidth={1.5} aria-hidden="true" />
        <span className="btn__label">Call {CONTACT.phoneDisplay}</span>
      </a>
    </div>
  );
}

/**
 * The closing invitation on every page but Contact: a sunset blurred into a warm wash behind a
 * pane of frosted glass, so the last thing on every page is the sea's colour, not a flat band.
 */
export function ReserveBand() {
  return (
    <section className="reserve grain" aria-labelledby="reserve-title">
      <img className="reserve__wash" src={photoSource('sunset-shore').small} alt="" loading="lazy" decoding="async" />
      <div className="wrap">
        <Reveal className="reserve__pane glass">
          <h2 id="reserve-title" className="h2">
            We&rsquo;d love to <em>welcome you</em>
          </h2>
          <p className="lede">
            Tell us your dates and how many of you are coming, and we&rsquo;ll take care of the
            rest. Message us on WhatsApp, or give us a call.
          </p>
          <ReserveButtons />
        </Reveal>
      </div>
    </section>
  );
}

/** A review's first sentence, set large, and the rest. The words themselves never change. */
export function splitLead(quote: string): [string, string] {
  const m = quote.match(/^(.+?[.!?]+)\s+([\s\S]*)$/);
  return m ? [m[1], m[2]] : [quote, ''];
}

/**
 * What guests wrote, word for word: each review's first sentence in the display face, the
 * rest beneath it, set loosely across the page like notes in a guest book.
 */
export function Reviews({ tone = 'shell' }: { tone?: 'shell' | 'sand' }) {
  return (
    <section className={`section voices voices--${tone}`} aria-labelledby="voices-title">
      <div className="wrap">
        <Reveal className="voices__head">
          <h2 id="voices-title" className="display">
            In our guests&rsquo; <em>words</em>
          </h2>
        </Reveal>
        <ul className="voices__list">
          {REVIEWS.map((r, i) => {
            const [lead, rest] = splitLead(r.quote);
            return (
              <li key={r.name} className={`voices__item voices__item--${i}`}>
                <Reveal as="figure" delay={i * 120}>
                  <blockquote>
                    <p className="voices__lead">{lead}</p>
                    {rest && <p>{rest}</p>}
                  </blockquote>
                  <figcaption>
                    <span>
                      {r.name}
                      {r.from && <span className="voices__from">, {r.from}</span>}
                    </span>
                  </figcaption>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Distances to the nearest stations and the airport. */
export function GettingHere() {
  return (
    <dl className="distances">
      {GETTING_HERE.map((g) => (
        <div key={g.place}>
          <dt>{g.place}</dt>
          <dd>{g.distance}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The four first facts as a frosted strip over the hero film. */
export function QuickFacts() {
  return (
    <ul className="facts glass" aria-label="At a glance">
      {QUICK_FACTS.map((f) => (
        <li key={f.label}>
          <Icon name={f.icon} />
          <span className="facts__long">{f.label}</span>
          <span className="facts__short" aria-hidden="true">
            {f.short}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Facilities with their icons. compact: a single row of icon and name, for the home page. */
export function FacilityList({ compact = false }: { compact?: boolean }) {
  if (compact)
    return (
      <ul className="amenities">
        {FACILITIES.map(({ name, icon }) => (
          <li key={name}>
            <Icon name={icon} size={30} />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    );
  return (
    <dl className="facilities">
      {FACILITIES.map(({ name, detail, icon }) => (
        <div key={name}>
          <dt>
            <Icon name={icon} size={28} />
            {name}
          </dt>
          {detail.map((d) => (
            <dd key={d}>{d}</dd>
          ))}
        </div>
      ))}
    </dl>
  );
}

const FOOTER_PRINTS: PhotoId[] = ['sunset-palms', 'house-dusk', 'balcony-swing'];

/**
 * The close of every page, kept compact: the dusk ground with the house at dusk blurred into
 * a low glow, three small prints laid across its top edge, then one row of the brand, how to
 * find and reach the house, and the pages. (The invitation itself is the band above.)
 */
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__wash" aria-hidden="true">
        <img className="footer__glow" src={photoSource('house-dusk').small} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="footer__prints" aria-hidden="true">
        {FOOTER_PRINTS.map((id, i) => (
          <div key={id} className={`footer__print footer__print--${i}`}>
            <Photo id={id} variant="print" sizes="(min-width: 960px) 150px, 26vw" credit={false} />
          </div>
        ))}
      </div>

      <div className="wrap footer__grid">
        <div className="footer__brand">
          <img src="/photos/logo.png" width={160} height={160} alt="" />
          <div>
            <p className="footer__name">Corniche Beach Resort</p>
            <p>
              A Sea Side Getaway. <em>Experience Tranquility.</em>
            </p>
          </div>
        </div>

        <address className="footer__col">
          <p className="footer__label">Find us</p>
          <p>
            {CONTACT.addressLines[0]}
            <br />
            {CONTACT.addressLines[1]}
          </p>
          <p>
            <a className="footer__link" href={CONTACT.map} target="_blank" rel="noopener">
              <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
              Open in Google Maps
            </a>
          </p>
        </address>

        <div className="footer__col">
          <p className="footer__label">Talk to us</p>
          <ul className="footer__talk">
            <li>
              <a className="footer__link" href={CONTACT.whatsapp} target="_blank" rel="noopener">
                <WhatsAppIcon size={15} />
                WhatsApp
              </a>
            </li>
            <li>
              <a className="footer__link" href={CONTACT.tel}>
                <Phone size={15} strokeWidth={1.5} aria-hidden="true" />
                {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="footer__link" href={`mailto:${CONTACT.email}`}>
                <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <p className="footer__label">The house</p>
          <FooterNav />
        </nav>
      </div>
      <div className="wrap footer__base">
        <p>© {new Date().getFullYear()} Corniche Beach Resort</p>
        <details className="footer__credits">
          <summary>Photo credits</summary>
          <ul>
            {credits().map((p) => (
              <li key={p.id}>
                {p.label}:{' '}
                <a href={p.credit!.source} target="_blank" rel="noopener">
                  {p.credit!.author}
                </a>
                ,{' '}
                <a href={p.credit!.licenseUrl} target="_blank" rel="noopener">
                  {p.credit!.license}
                </a>
                , colour-graded
              </li>
            ))}
          </ul>
          <p>All other photos and films are the resort&rsquo;s own.</p>
        </details>
      </div>
    </footer>
  );
}
