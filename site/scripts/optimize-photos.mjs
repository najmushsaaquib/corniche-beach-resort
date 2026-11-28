// Turns the source photos in ../reference into page-ready WebP files in public/photos, and
// records each photo's size in content/photo-sizes.json so <img> tags reserve their space.
// Run by hand (`bun run photos`) after changing a source photo; the output is committed. Safe to re-run.
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const REF = path.resolve(ROOT, '../reference');
const OUT = path.join(ROOT, 'public/photos');

/** Output id → source file (relative to ../reference). Ids are what content/resort.ts uses. */
const SOURCES = {
  // The resort's own photos
  'sunset-palms': 'photos/2021-12-06.jpg',
  'sea-dusk': 'photos/IMG-20241230-WA0001.jpg',
  'sea-waves': 'photos/IMG-20241230-WA0004.jpg',
  'sunset-shore': 'photos/IMG-20241230-WA0005.jpg',
  'palms-path': 'photos/IMG-20241230-WA0002.jpg',
  'balcony-swing': 'photos/IMG-20241230-WA0007.jpg',
  sitout: 'photos/Screenshot_20191121-102100_Facebook.jpg',
  'house-day': 'photos/2022-10-03.jpg',
  porch: 'photos/20221020_141901.jpg',
  'house-dusk': 'photos/2024-12-08.jpg',
  'house-night': 'photos/IMG-20241230-WA0016.jpg',
  'house-lights': 'photos/IMG-20241230-WA0015.jpg',
  parking: 'photos/IMG-20241230-WA0018.jpg',
  'garden-gazebo': 'photos/IMG-20241230-WA0010.jpg',
  'garden-swing': 'photos/IMG-20241230-WA0014.jpg',
  'garden-lawn': 'photos/2024-12-08-1.jpg',
  'garden-path': 'photos/IMG-20241230-WA0012.jpg',
  'bedroom-sea': 'photos/2021-12-06-1.jpg',
  'bedroom-ac': 'photos/IMG_20211118_223831.jpg',
  'bedroom-twin': 'photos/IMG_20211118_223958.jpg',
  'bedroom-bright': 'photos/IMG-20241230-WA0021.jpg',
  'bedroom-wardrobe': 'photos/b2.jpg',
  'kitchenette-stove': 'photos/k1.jpg',
  'kitchenette-fridge': 'photos/IMG-20241230-WA0008.jpg',
  sitting: 'photos/IMG-20241230-WA0020.jpg',
  // From the old site's Gallery page
  terrace: 'photos/1.jpg',
  'shore-road': 'photos/222249470.jpg',
  'sea-fence': 'photos/224718711.jpg',
  'kitchenette-counter': 'photos/k2.jpg',
  'sitting-room': 'photos/r1.jpg',
  'bedroom-panel': 'photos/r2.jpg',
  // Openly licensed area photos (credits in ../reference/area/credits.json)
  'beach-drive': 'area/beach-drive.jpg',
  'beach-fisherman': 'area/beach-fisherman.jpg',
  'beach-sunset': 'area/beach-sunset.jpg',
  'fort-walls': 'area/fort-walls.jpg',
  'fort-corridor': 'area/fort-corridor.jpg',
  'pythal-ridge': 'area/pythal-ridge.jpg',
};

/**
 * One warm, slightly quiet grade for every photo, so phone shots and borrowed shots read as
 * one set: less saturation, a little warmth (red up, blue down) and softer blacks.
 * Borrowed area photos have bright blue skies and vivid greens, so they get a stronger dose.
 * Each sharp operation applies once per pipeline (a second .modulate() replaces the first),
 * so the strength is a parameter rather than a second pass.
 */
const GRADES = {
  own: { saturation: 0.88, blue: 0.93, lift: 8 },
  area: { saturation: 0.6, blue: 0.86, lift: 14 },
};

const grade = (img, { saturation, blue, lift }) =>
  img
    .modulate({ saturation, brightness: 1.02 })
    .recomb([
      [1.04, 0.02, 0],
      [0.01, 1.0, 0.0],
      [0, 0.03, blue],
    ])
    .linear(0.95, lift);

/** Photos with dark letterbox bars baked in. */
const TRIM = new Set(['kitchenette-stove', 'sitout']);
const trimmed = async (src) =>
  sharp(await sharp(src).rotate().trim({ background: '#000000', threshold: 60 }).toBuffer());

/** Two widths: phones take the small one through srcset, wide screens the large one. */
const WIDTHS = [800, 1800];

mkdirSync(OUT, { recursive: true });
const sizes = {};

for (const [id, rel] of Object.entries(SOURCES)) {
  const src = path.join(REF, rel);
  const image = TRIM.has(id) ? await trimmed(src) : sharp(src).rotate(); // honour EXIF orientation
  const { width, height } = await image.metadata();
  const outWidths = [];
  for (const w of WIDTHS) {
    const target = Math.min(w, width);
    if (outWidths.includes(target)) continue;
    const img = (TRIM.has(id) ? await trimmed(src) : sharp(src).rotate()).resize({ width: target });
    await grade(img, rel.startsWith('area/') ? GRADES.area : GRADES.own)
      .webp({ quality: 80 })
      .toFile(path.join(OUT, `${id}-${target}.webp`));
    outWidths.push(target);
  }
  sizes[id] = { width, height, widths: outWidths };
}

await sharp(path.join(REF, 'photos/logo.png'))
  .resize({ width: 160 })
  .png()
  .toFile(path.join(OUT, 'logo.png'));

writeFileSync(path.join(ROOT, 'content/photo-sizes.json'), JSON.stringify(sizes, null, 2) + '\n');
console.log(`✓ Optimised ${Object.keys(sizes).length} photos into public/photos`);
