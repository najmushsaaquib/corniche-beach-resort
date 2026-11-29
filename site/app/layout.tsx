import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Footer } from '@/components/Blocks';
import { Header } from '@/components/Header';
import './globals.css';
import '@/styles/site.css';

// Newsreader (Production Type) for headings: a soft, bookish serif with optical sizes, set at
// regular weight. Source Sans 3 (Adobe) for text. Both SIL OFL 1.1; licences sit beside the
// files in app/fonts.
const display = localFont({
  src: [
    { path: './fonts/Newsreader-normal.woff2', weight: '200 800', style: 'normal' },
    { path: './fonts/Newsreader-italic.woff2', weight: '200 800', style: 'italic' },
  ],
  variable: '--font-display',
  display: 'swap',
});
const text = localFont({
  src: [{ path: './fonts/SourceSans3-normal.woff2', weight: '200 900', style: 'normal' }],
  variable: '--font-text',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Corniche Beach Resort · Muzhappilangad Drive-in Beach, Kannur',
    template: '%s · Corniche Beach Resort',
  },
  description:
    'A calm seaside holiday home in front of Muzhappilangad Drive-in Beach, Kannur. Sea views, a garden and terrace, kitchenettes and halal breakfast. Reserve on WhatsApp.',
  icons: { icon: '/photos/logo.png' },
};

export const viewport: Viewport = {
  themeColor: '#f7f3ec',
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
      </body>
    </html>
  );
}
