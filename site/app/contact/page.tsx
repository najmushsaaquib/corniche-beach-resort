import type { Metadata } from 'next';
import { GettingHere, PageHeader, ReserveButtons } from '@/components/Blocks';
import { Reveal } from '@/components/Reveal';
import { CONTACT } from '@/content/resort';

export const metadata: Metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Plan your stay"
        intro="Message us on WhatsApp or call. Tell us your dates and how many of you are coming."
        photo="sea-dusk"
      />

      <section className="section">
        <div className="wrap split contact">
          <Reveal className="split__text">
            <p className="label">Advance reservations</p>
            <h2 className="h2">The quickest way is WhatsApp</h2>
            <p>Your message opens with space for your dates and the number of guests, so we can answer straight away.</p>
            <ReserveButtons />
          </Reveal>
          <Reveal delay={150}>
            <address className="card">
              <div>
                <p className="label">Address</p>
                <p>
                  {CONTACT.addressLines[0]}
                  <br />
                  {CONTACT.addressLines[1]}
                </p>
                <a className="textlink" href={CONTACT.map} target="_blank" rel="noopener">
                  Open in Google Maps
                </a>
              </div>
              <div>
                <p className="label">Phone and email</p>
                <p>
                  <a href={CONTACT.tel}>{CONTACT.phoneDisplay}</a>
                  <br />
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </p>
              </div>
              <div>
                <p className="label">Getting here</p>
                <GettingHere />
              </div>
            </address>
          </Reveal>
        </div>
      </section>
    </>
  );
}
