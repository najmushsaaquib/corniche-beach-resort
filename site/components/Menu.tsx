import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import { MapPin } from 'lucide-react';
import { CONTACT, NAV } from '@/content/resort';
import { Photo } from './Photo';

const EASE = [0.22, 0.61, 0.36, 1] as const;
const ITEMS = [{ href: '/', label: 'Home' }, ...NAV];

/**
 * The phone menu: a welcome line, the pages in large type (each rising in turn), the house at
 * dusk as a pinned print in the space beside them, and the address at the foot. WhatsApp and
 * Call stay where they always are, in the dock at the very bottom (Header.tsx).
 * With reduced motion everything simply fades.
 */
export function Menu({
  open,
  pathname,
  onClose,
}: {
  open: boolean;
  pathname: string;
  onClose: () => void;
}) {
  const still = useReducedMotion();
  const rise = (delay: number): Variants => ({
    hidden: { opacity: 0, y: still ? 0 : 18 },
    shown: { opacity: 1, y: 0, transition: { duration: still ? 0.2 : 0.8, ease: EASE, delay } },
  });
  const list: Variants = {
    hidden: {},
    shown: { transition: { staggerChildren: still ? 0 : 0.06, delayChildren: 0.08 } },
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="menu"
          className="menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <motion.div className="menu__inner" initial="hidden" animate="shown">
            <motion.p className="menu__welcome" variants={rise(0)}>
              A quiet holiday home on Muzhappilangad Drive-in Beach.
            </motion.p>

            <div className="menu__body">
              <motion.ul className="menu__links" variants={list}>
                {ITEMS.map((n) => (
                  <motion.li key={n.href} variants={rise(0)}>
                    <Link
                      href={n.href}
                      onClick={onClose}
                      aria-current={pathname === n.href ? 'page' : undefined}
                    >
                      {n.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                className="menu__print"
                variants={{
                  hidden: { opacity: 0, y: still ? 0 : 24, rotate: still ? 3 : 7 },
                  shown: {
                    opacity: 1,
                    y: 0,
                    rotate: 3,
                    transition: still
                      ? { duration: 0.2 }
                      : { type: 'spring', stiffness: 70, damping: 16, delay: 0.22 },
                  },
                }}
              >
                <Photo id="house-dusk" variant="print" sizes="(max-width: 900px) 44vw, 220px" />
              </motion.div>
            </div>

            <motion.address className="menu__address" variants={rise(0.42)}>
              <MapPin size={16} strokeWidth={1.25} aria-hidden="true" />
              <span>
                {CONTACT.addressLines[0]}, {CONTACT.addressLines[1]}
                <br />
                <a href={CONTACT.map} target="_blank" rel="noopener">
                  Open in Google Maps
                </a>
              </span>
            </motion.address>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
