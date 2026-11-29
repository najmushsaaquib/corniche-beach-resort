import { describe, expect, it } from 'vitest';
import { PHOTOS, type PhotoId } from '@/content/resort';
import sizes from '@/content/photo-sizes.json';
import { zoomLink } from './viewer';

describe('zoomLink', () => {
  it('points every photo at its largest file, with that file’s size', () => {
    for (const id of Object.keys(PHOTOS) as PhotoId[]) {
      const link = zoomLink(id);
      const { widths, width, height } = sizes[id];
      expect(link.href).toBe(`/photos/${id}-${widths[widths.length - 1]}.webp`);
      expect([link['data-w'], link['data-h']]).toEqual([width, height]);
    }
  });

  it('carries the credit for borrowed photos and none for the resort’s own', () => {
    expect(zoomLink('fort-walls')['data-credit']).toMatch(/CC BY-SA/);
    expect(zoomLink('fort-walls')['data-credit-href']).toMatch(/^https:\/\/commons\.wikimedia\.org/);
    expect(zoomLink('house-dusk')).not.toHaveProperty('data-credit');
  });
});
