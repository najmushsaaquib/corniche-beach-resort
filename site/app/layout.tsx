import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Footer } from '@/components/Blocks';
import { BackToTop } from '@/components/BackToTop';
import { Header } from '@/components/Header';
import { SHARE_IMAGE, SITE_NAME, SITE_URL } from '@/lib/meta';
import { PhotoViewer } from '@/components/PhotoViewer';
import './globals.css';
import '@/styles/site.css';

// Playfair Display (Claus Eggers Sørensen) for headings, chosen on 2026-11-29 over Bodoni Moda
// for easier reading at size, with real bold and italic; Jost (indestructible type*) for text.
// Both SIL OFL 1.1; licences sit beside the files in app/fonts.
const display = localFont({
  src: [
    { path: './fonts/PlayfairDisplay-normal-400_900.woff2', weight: '400 900', style: 'normal' },
    { path: './fonts/PlayfairDisplay-italic-400_900.woff2', weight: '400 900', style: 'italic' },
  ],
  variable: '--font-display',
  display: 'swap',
});
const text = localFont({
  src: [
    { path: './fonts/Jost-normal-300_600.woff2', weight: '300 600', style: 'normal' },
    { path: './fonts/Jost-italic-300_500.woff2', weight: '300 500', style: 'italic' },
  ],
  variable: '--font-text',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Corniche Beach Resort · Muzhappilangad Drive-in Beach, Kannur',
    template: '%s · Corniche Beach Resort',
  },
  description:
    'A calm seaside holiday home in front of Muzhappilangad Drive-in Beach, Kannur. Sea views, a garden and terrace, kitchenettes and halal breakfast. Plan your stay on WhatsApp.',
  icons: { icon: '/photos/logo.png', apple: '/photos/logo.png' },
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  // The card a shared link shows on WhatsApp, Facebook, X and iMessage (lib/meta.ts).
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE_NAME,
    locale: 'en_IN',
    title: 'Corniche Beach Resort · Muzhappilangad Drive-in Beach, Kannur',
    description:
      'A calm seaside holiday home in front of Muzhappilangad Drive-in Beach, Kannur. Sea views, a garden and terrace, and halal breakfast. Plan your stay on WhatsApp.',
    images: [SHARE_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [SHARE_IMAGE.url] },
};

export const viewport: Viewport = {
  themeColor: '#18203a',
  colorScheme: 'light',
};

// Marks the page as scripted before first paint, so reveal motion never hides content without JS.
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The JS_FLAG script adds `js` to this tag before React loads; that change is expected.
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
        <PhotoViewer />
      </body>
    </html>
  );
}
