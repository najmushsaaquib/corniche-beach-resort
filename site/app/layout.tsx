import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Footer } from '@/components/Blocks';
import { BackToTop } from '@/components/BackToTop';
import { Header } from '@/components/Header';
import { PhotoViewer } from '@/components/PhotoViewer';
import './globals.css';
import '@/styles/site.css';

// Bodoni Moda (indestructible type*) for headings, with real bold and italic; Jost (also
// indestructible type*) for text. Both SIL OFL 1.1; licences sit beside the files in app/fonts.
const display = localFont({
  src: [
    { path: './fonts/BodoniModa-normal-400_900.woff2', weight: '400 900', style: 'normal' },
    { path: './fonts/BodoniModa-italic-400_900.woff2', weight: '400 900', style: 'italic' },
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
  icons: { icon: '/photos/logo.png' },
};

export const viewport: Viewport = {
  themeColor: '#18203a',
  colorScheme: 'light',
};

// Marks the page as scripted before first paint, so reveal motion never hides content without JS.
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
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
