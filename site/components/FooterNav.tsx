'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV } from '@/content/resort';

const ITEMS = [{ href: '/', label: 'Home' }, ...NAV];

/** The footer's pages, with the one you're on lit in gold. */
export function FooterNav() {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  return (
    <ul className="footer__nav">
      {ITEMS.map((n) => (
        <li key={n.href}>
          <Link href={n.href} aria-current={pathname === n.href ? 'page' : undefined}>
            {n.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
