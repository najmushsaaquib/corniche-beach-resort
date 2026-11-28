import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT, FACILITIES, GETTING_HERE, NAV, QUICK_FACTS, REVIEWS, credits, type PhotoId } from '@/content/resort';
import { photoSource } from '@/lib/photo';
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
        Reserve on WhatsApp
      </a>
      <a className="btn btn--line" href={CONTACT.tel}>
        <Phone size={17} strokeWidth={1.5} aria-hidden="true" />
        {CONTACT.phoneDisplay}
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
    <section className="reserve" aria-labelledby="reserve-title">
      <img className="reserve__wash" src={photoSource('sunset-shore').small} alt="" loading="lazy" decoding="async" />
      <div className="wrap">
        <Reveal className="reserve__pane glass">
          <h2 id="reserve-title" className="h2">
            Plan your <em>stay</em>
          </h2>
          <p className="lede">
            Message us on WhatsApp or call to reserve. Tell us your dates and who&rsquo;s coming, and
            we&rsquo;ll take it from there.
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
                    <p>
                      <span className="voices__lead">{lead}</span> {rest}
                    </p>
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
          <span>{f.label}</span>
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

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <img src="/photos/logo.png" width={160} height={160} alt="" />
          <p className="footer__name">Corniche Beach Resort</p>
          <p>A Sea Side Getaway. Experience Tranquility.</p>
        </div>
        <address className="footer__contact">
          <p>
            <MapPin size={17} strokeWidth={1.5} aria-hidden="true" />
            <span>
              {CONTACT.addressLines[0]}, {CONTACT.addressLines[1]}
            </span>
          </p>
          <p>
            <Phone size={17} strokeWidth={1.5} aria-hidden="true" />
            <a href={CONTACT.tel}>{CONTACT.phoneDisplay}</a>
          </p>
          <p>
            <Mail size={17} strokeWidth={1.5} aria-hidden="true" />
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
        </address>
        <nav aria-label="Footer">
          <ul className="footer__nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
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
