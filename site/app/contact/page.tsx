import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { Mail, MapPin, Phone } from 'lucide-react';
import { GettingHere, PageHeader, ReserveButtons } from '@/components/Blocks';
import { Reveal } from '@/components/Reveal';
import { CONTACT } from '@/content/resort';

export const metadata: Metadata = pageMeta(
  '/contact',
  'Contact',
  'Ask about dates on WhatsApp or call us. Drive in beach, Muzhappilangad, Edakkad, Kerala 670662.',
);

export default function Contact() {
  return (
    <>
      <PageHeader
        title="Plan your stay"
        intro="Message us on WhatsApp or call. Tell us your dates and how many of you are coming."
        photo="sea-dusk"
      />

      <section className="section">
        <div className="wrap split contact">
          <Reveal className="split__text">
            <h2 className="h2">The quickest way is WhatsApp</h2>
            <p className="lede lede--ink">
              Your message opens with space for your dates and the number of guests, so we can
              answer straight away.
            </p>
            <ReserveButtons tone="light" />
            <h3 className="h3">Getting here</h3>
            <GettingHere />
          </Reveal>
          <Reveal delay={120}>
            <address className="card">
              <p className="card__name">{CONTACT.name}</p>
              <p className="card__row">
                <MapPin size={20} strokeWidth={1.25} aria-hidden="true" />
                <span>
                  {CONTACT.addressLines[0]}
                  <br />
                  {CONTACT.addressLines[1]}
                </span>
              </p>
              <p className="card__row">
                <Phone size={20} strokeWidth={1.25} aria-hidden="true" />
                <a href={CONTACT.tel}>{CONTACT.phoneDisplay}</a>
              </p>
              <p className="card__row">
                <Mail size={20} strokeWidth={1.25} aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email.split('@')[0]}@<wbr />
                  {CONTACT.email.split('@')[1]}
                </a>
              </p>
              <a className="textlink" href={CONTACT.map} target="_blank" rel="noopener">
                Open in Google Maps
              </a>
            </address>
          </Reveal>
        </div>
      </section>
    </>
  );
}
