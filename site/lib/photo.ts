import sizes from '@/content/photo-sizes.json';
import type { PhotoId } from '@/content/resort';

export interface PhotoSource {
  src: string;
  srcSet: string;
  /** The smallest file, for blurred backdrops where detail doesn't matter. */
  small: string;
  width: number;
  height: number;
}

/**
 * Which photos in a gallery group print wide (two columns) so the group fills whole rows.
 * Wide prints take two cells and the others one; with four columns the total must be a
 * multiple of four. Any extra wide prints are printed narrow instead, starting from the end
 * of the group. That also keeps the narrow count even, so two columns on phones fill too.
 */
export function widePrints(ids: PhotoId[]): Set<PhotoId> {
  const wide = ids.filter((id) => sizes[id].width > sizes[id].height);
  const cells = ids.length + wide.length;
  const excess = cells % 4;
  return new Set(wide.slice(0, wide.length - excess));
}

/** The <img> attributes for a photo: the largest file as src, every width in srcset. */
export function photoSource(id: PhotoId): PhotoSource {
  const { width, height, widths } = sizes[id];
  const files = widths.map((w) => ({ w, url: `/photos/${id}-${w}.webp` }));
  return {
    src: files[files.length - 1].url,
    srcSet: files.map((f) => `${f.url} ${f.w}w`).join(', '),
    small: files[0].url,
    width,
    height,
  };
}
