import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { CONTACT, FACILITIES, GETTING_HERE, NAV, REVIEWS, credits, type PhotoId } from '@/content/resort';
import { photoSource } from '@/lib/photo';
import { Icon } from './Icons';
import { Photo } from './Photo';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

/** The opening of every inner page: a tall photo with the page title low on it. */
export function PageHeader({
  label,
  title,
  intro,
  photo,
}: {
  label: string;
  title: ReactNode;
  intro: string;
  photo: PhotoId;
}) {
  return (
    <section className="pagehead">
      <Photo id={photo} sizes="100vw" variant="bleed" className="pagehead__photo" priority />
      <div className="pagehead__text wrap">
        <p className="label label--light enter">{label}</p>
        <h1 className="h1 enter enter--2">{title}</h1>
        <p className="pagehead__intro enter enter--3">{intro}</p>
      </div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="textlink" href={href}>
      {children}
      <ArrowRight size={16} strokeWidth={1.25} aria-hidden="true" />
    </Link>
  );
}

/** WhatsApp first (the host answers there), then a plain phone call. */
export function ReserveButtons({ tone = 'ink' }: { tone?: 'ink' | 'light' }) {
  return (
    <div className={`actions actions--${tone}`}>
      <a className="btn btn--solid" href={CONTACT.whatsapp} target="_blank" rel="noopener">
        <WhatsAppIcon size={16} />
        Ask about dates
      </a>
      <a className="btn btn--line" href={CONTACT.tel}>
        <Phone size={15} strokeWidth={1.25} aria-hidden="true" />
        Call {CONTACT.phoneDisplay}
      </a>
    </div>
  );
}

/** The closing invitation on every page but Contact. */
export function PlanStay() {
  return (
    <section className="plan grain" aria-labelledby="plan-title">
      <img className="plan__wash" src={photoSource('sunset-shore').small} alt="" loading="lazy" decoding="async" />
      <Reveal className="wrap plan__inner">
        <p className="label">Plan your stay</p>
        <h2 id="plan-title" className="h2">
          Tell us your dates, and we&rsquo;ll take care of the rest
        </h2>
        <p className="plan__note">
          Message us on WhatsApp or call. Let us know when you&rsquo;d like to come and how many of
          you there are.
        </p>
        <ReserveButtons />
        <GettingHere />
      </Reveal>
    </section>
  );
}

/**
 * A review's first sentence and the rest. A sentence only ends where the next one starts
 * with a capital, so a lead never leaves the rest opening mid-sentence. The words
 * themselves never change.
 */
export function splitLead(quote: string): [string, string] {
  const m = quote.match(/^(.+?[.!?]+)\s+([A-Z][\s\S]*)$/);
  return m ? [m[1], m[2]] : [quote, ''];
}

/** What guests wrote, word for word: the first sentence set larger, the rest beneath. */
export function Reviews() {
  return (
    <section className="section voices" aria-labelledby="voices-title">
      <div className="wrap">
        <Reveal className="sectionhead">
          <p className="label">Guests</p>
          <h2 id="voices-title" className="h2">
            In their words
          </h2>
        </Reveal>
        <ul className="voices__list">
          {REVIEWS.map((r, i) => {
            const [lead, rest] = splitLead(r.quote);
            return (
              <li key={r.name}>
                <Reveal as="figure" delay={i * 140} className="voice">
                  <blockquote>
                    <p className="voice__lead">{lead}</p>
                    {rest && <p>{rest}</p>}
                  </blockquote>
                  <figcaption>
                    {r.name}
                    {r.from && <span>, {r.from}</span>}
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

/** Every stay includes: the facilities, each with its details. */
export function FacilityList() {
  return (
    <dl className="facilities">
      {FACILITIES.map(({ name, detail, icon }) => (
        <div key={name}>
          <dt>
            <Icon name={icon} size={22} />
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
          <p>A seaside getaway on Muzhappilangad Drive-in Beach.</p>
        </div>
        <address className="footer__contact">
          <p className="label">Find us</p>
          <p>
            {CONTACT.addressLines[0]}
            <br />
            {CONTACT.addressLines[1]}
          </p>
          <p>
            <a href={CONTACT.map} target="_blank" rel="noopener">
              Open in Google Maps
            </a>
          </p>
        </address>
        <div className="footer__contact">
          <p className="label">Talk to us</p>
          <p>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener">
              WhatsApp
            </a>
            <br />
            <a href={CONTACT.tel}>{CONTACT.phoneDisplay}</a>
            <br />
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
        </div>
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
