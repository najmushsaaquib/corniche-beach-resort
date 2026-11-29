import type { Metadata } from 'next';

/** Where the site lives now (the review address); change this when it moves to its own domain. */
export const SITE_URL = 'https://resort.najmushsaaquib.com';
export const SITE_NAME = 'Corniche Beach Resort';
/** Bump after running `bun run og`, so WhatsApp and the others fetch the new card. */
const OG_VERSION = 2;

export const SHARE_IMAGE = {
  url: `/og/corniche.jpg?v=${OG_VERSION}`,
  width: 1200,
  height: 630,
  alt: 'Corniche Beach Resort: the sea at sunset through the palms, Muzhappilangad, Kannur',
};

/**
 * A page's title and description, carried into the card a shared link shows (WhatsApp,
 * Facebook, X, iMessage), with the same picture on every page.
 */
export function pageMeta(path: string, title: string, description: string): Metadata {
  const full = `${title} · ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: SITE_NAME,
      locale: 'en_IN',
      title: full,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: { card: 'summary_large_image', title: full, description, images: [SHARE_IMAGE.url] },
  };
}
