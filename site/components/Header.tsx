'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, X } from 'lucide-react';
import { CONTACT, NAV } from '@/content/resort';
import { dockDwell, dockShown } from '@/lib/dock';
import { Menu as MenuPanel } from './Menu';
import { WaveMenuIcon } from './WaveMenuIcon';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Sits over each page's opening image in white, then settles onto frosted sand once the page
 * scrolls. On phones the links move into a full-screen menu, and a two-button bar (WhatsApp,
 * Call) rises at the bottom once it's welcome: past the opening screen, after a few seconds'
 * stay; then it stays (lib/dock.ts), stepping aside only while the hero's own buttons are on
 * screen, so it never covers them. With the menu open it is always there.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // The same page with or without a trailing slash (/about and /about/).
  const pathname = usePathname().replace(/\/$/, '') || '/';

  // The dock rises once the visitor is past the opening screen and has stayed a few
  // seconds; from then on it stays for the rest of the visit.
  const [risen, setRisen] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const waitMs = dockDwell();
    const pastHero = () => window.scrollY > window.innerHeight * 0.7;
    const check = () => {
      if (
        dockShown({
          menuOpen: false,
          risen: false,
          pastHero: pastHero(),
          dwellMs: performance.now() - start,
          waitMs,
        })
      )
        setRisen(true);
    };
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      check();
    };
    onScroll();
    const dwell = window.setTimeout(check, waitMs);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(dwell);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // The hero has its own WhatsApp and Call buttons; while they are on screen the dock
  // steps aside rather than cover them, and returns once they have scrolled away.
  const [ctaInView, setCtaInView] = useState(false);
  useEffect(() => {
    const cta = document.querySelector('.hero__actions');
    if (!cta) return;
    const io = new IntersectionObserver(([entry]) => setCtaInView(entry.isIntersecting), {
      // Count the buttons as "in view" a little before they reach the dock's band.
      rootMargin: '0px 0px 64px 0px',
    });
    io.observe(cta);
    return () => io.disconnect();
  }, [pathname]);

  // Only the home page has a hero with buttons; elsewhere a stale "in view" never counts.
  const dock = open || (risen && !(ctaInView && pathname === '/'));

  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closedByKey = useRef(false);

  // While the menu is open: Esc closes it, the page beneath can't scroll, focus moves to the
  // menu panel and Tab stays inside the header and the dock. Closing with Esc returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const focusables = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>('.header a[href], .header button, .dock a[href]'),
      ).filter((el) => el.offsetParent !== null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closedByKey.current = true;
        setOpen(false);
      }
      if (e.key !== 'Tab') return;
      const all = focusables();
      const first = all[0];
      const last = all[all.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('menu-open');
    const t = window.setTimeout(
      () => headerRef.current?.querySelector<HTMLElement>('.menu')?.focus(),
      60,
    );
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('menu-open');
      // Back to the toggle only for the keyboard; after a tap, a ring there would only jar.
      if (closedByKey.current) toggle?.focus({ preventScroll: true });
      closedByKey.current = false;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        ref={headerRef}
        className={`header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
      >
        <div className="header__bar">
          <Link className="header__brand" href="/" onClick={close}>
            <img src="/photos/logo.png" width={160} height={160} alt="" />
            <span>Corniche Beach Resort</span>
          </Link>

          <nav className="header__nav" aria-label="Main">
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={pathname === n.href ? 'page' : undefined}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <a
            className="btn btn--line header__reserve"
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener"
          >
            Plan your stay
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="header__toggle"
            aria-expanded={open}
            aria-controls={open ? 'menu' : undefined}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} strokeWidth={1.25} /> : <WaveMenuIcon />}
          </button>
        </div>

        <MenuPanel open={open} pathname={pathname} onClose={close} />
      </header>

      <nav
        className={`dock${dock ? ' is-shown' : ''}${open ? ' is-over-menu' : ''}`}
        aria-label="Quick contact"
        inert={!dock}
      >
        <a href={CONTACT.whatsapp} target="_blank" rel="noopener">
          <WhatsAppIcon size={16} />
          WhatsApp
        </a>
        <a href={CONTACT.tel}>
          <Phone size={15} strokeWidth={1.25} aria-hidden="true" />
          Call
        </a>
      </nav>
    </>
  );
}
