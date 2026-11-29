// Draws the 1200×630 share card (OpenGraph) at public/og/corniche.jpg: the card WhatsApp,
// Facebook, X and others show when someone shares a link to the site.
// A one-off asset, not part of the build. Regenerate with: bun run og
// After regenerating, bump OG_VERSION in content/resort.ts so the apps fetch it afresh.
//
// Ported from ../najmushsaaquib.com (scripts/generate-og.mjs): @resvg/resvg-js renders the
// SVG with explicit font files (scripts/fonts/, TTFs from google/fonts, SIL OFL), since it
// can't read the .woff2 files the site serves.
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const W = 1200;
const H = 630;
const WHITE = '#fffbf4';
const GOLD = '#e2c48f';
const DUSK = '#241912';

const fonts = ['PlayfairDisplay.ttf', 'PlayfairDisplay-Italic.ttf', 'Jost.ttf'].map((f) =>
  path.join(__dirname, 'fonts', f),
);
const DISPLAY = 'Playfair Display';

// The sea at sunset through the palms, the resort's own photo; resvg needs JPEG or PNG.
const photo = await sharp(path.join(root, 'public/photos/sunset-palms-1360.webp'))
  .resize(W, H, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 88 })
  .toBuffer();
const logo = await sharp(path.join(root, 'public/photos/logo.png'))
  .resize(120, 120)
  .png()
  .toBuffer();
const b64 = (buf, type) => `data:${type};base64,${buf.toString('base64')}`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="veil" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${DUSK}" stop-opacity="0.92"/>
      <stop offset="0.5" stop-color="${DUSK}" stop-opacity="0.62"/>
      <stop offset="1" stop-color="${DUSK}" stop-opacity="0.05"/>
    </linearGradient>
    <clipPath id="logo"><circle cx="${84 + 30}" cy="${92 + 30}" r="30"/></clipPath>
  </defs>
  <image width="${W}" height="${H}" href="${b64(photo, 'image/jpeg')}" preserveAspectRatio="xMidYMid slice"/>
  <rect width="${W}" height="${H}" fill="url(#veil)"/>

  <image x="84" y="92" width="60" height="60" clip-path="url(#logo)" href="${b64(logo, 'image/png')}"/>
  <text x="164" y="131" font-family="Jost" font-weight="500" font-size="17" letter-spacing="3.4" fill="${GOLD}">MUZHAPPILANGAD · KANNUR · KERALA</text>

  <text x="80" y="300" font-family="${DISPLAY}" font-weight="500" font-size="104" fill="${WHITE}">Corniche</text>
  <text x="80" y="400" font-family="${DISPLAY}" font-style="italic" font-weight="400" font-size="96" fill="${GOLD}">Beach Resort</text>

  <text x="84" y="470" font-family="Jost" font-weight="400" font-size="28" fill="${WHITE}">A seaside getaway on Muzhappilangad Drive-in Beach.</text>
  <rect x="84" y="512" width="56" height="1.5" fill="${GOLD}"/>
  <text x="84" y="552" font-family="Jost" font-weight="500" font-size="19" letter-spacing="3" fill="${WHITE}" fill-opacity="0.86">SEA VIEWS · GARDEN · HALAL BREAKFAST · PLAN YOUR STAY ON WHATSAPP</text>
</svg>`;

const png = new Resvg(svg, { font: { fontFiles: fonts, loadSystemFonts: false } }).render().asPng();
await sharp(png)
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(root, 'public/og/corniche.jpg'));
console.log(`✓ Wrote public/og/corniche.jpg (1200×630, ${DISPLAY} and Jost)`);
