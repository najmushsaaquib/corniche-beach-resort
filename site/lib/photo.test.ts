import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { GALLERY, GLANCE, PHOTOS, PLACES, STAY, TOUR, WELCOME, type PhotoId } from '@/content/resort';
import { photoSource, widePrints } from './photo';

// Silent failure guarded: a photo id that resolves to a missing file renders a broken
// image with no build error, and a borrowed photo without a credit breaks its licence.
const used: PhotoId[] = [
  ...WELCOME.photos,
  ...STAY.photos,
  ...PLACES.map((p) => p.photo),
  ...GALLERY.flatMap((g) => g.photos),
  ...GLANCE.photos,
  ...TOUR.flatMap((t) => t.photos),
];

describe('photos', () => {
  it.each(used)('%s has every file its srcset names', (id) => {
    const { srcSet } = photoSource(id);
    for (const entry of srcSet.split(', ')) {
      const url = entry.split(' ')[0];
      expect(existsSync(path.join(import.meta.dirname, '../public', url))).toBe(true);
    }
  });

  it('credits every photo that is not the resort’s own', () => {
    const borrowed = Object.entries(PHOTOS).filter(([id]) =>
      /^(beach|fort|pythal)-/.test(id),
    );
    for (const [id, p] of borrowed) expect(p, id).toHaveProperty('credit');
  });
});

describe('gallery rows', () => {
  // Silent failure guarded: a group whose cells don't fill whole rows leaves holes.
  it.each(GALLERY.map((g) => [g.title, g.photos] as const))('%s fills whole rows', (_, ids) => {
    const wide = widePrints([...ids]);
    expect((ids.length + wide.size) % 4).toBe(0);
    expect((ids.length - wide.size) % 2).toBe(0);
  });
});
