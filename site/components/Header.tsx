'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { CONTACT, NAV } from '@/content/resort';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Sits over each page's opening image in light type, then settles onto paper once the page
 * scrolls. On phones the links move into a full-screen menu, and once the opening image has
 * passed, a two-button bar (WhatsApp, Call) rests at the bottom of the screen.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [past, setPast] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setPast(window.scrollY > window.innerHeight * 0.7);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('menu-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('menu-open');
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
        <div className="header__bar">
          <Link className="header__brand" href="/" onClick={close}>
            Corniche <span>Beach Resort</span>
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

          <a className="header__reserve" href={CONTACT.whatsapp} target="_blank" rel="noopener">
            Plan your stay
          </a>

          <button
            type="button"
            className="header__toggle"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} strokeWidth={1.25} /> : <Menu size={24} strokeWidth={1.25} />}
          </button>
        </div>

        <div id="menu" className="menu" hidden={!open}>
          <ul>
            <li>
              <Link href="/" onClick={close}>
                Home
              </Link>
            </li>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={close}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="menu__contact">
            {CONTACT.addressLines[0]}, {CONTACT.addressLines[1]}
          </p>
        </div>
      </header>

      <nav className={`dock${past && !open ? ' is-shown' : ''}`} aria-label="Quick contact">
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
