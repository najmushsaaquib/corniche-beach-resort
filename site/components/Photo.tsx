import { photo as getPhoto, type PhotoId } from '@/content/resort';
import { photoSource } from '@/lib/photo';
import { zoomLink } from '@/lib/viewer';

interface PhotoProps {
  id: PhotoId;
  /** The CSS width the photo occupies, for picking the right file from srcset. */
  sizes: string;
  /**
   * print: mounted with a white border and a pinned label (the gallery look).
   * plain: the image alone, with a quiet caption line beneath.
   * bleed: the image alone, filling its box (page headers); the credit sits on the image.
   */
  variant?: 'print' | 'plain' | 'bleed';
  className?: string;
  priority?: boolean;
  caption?: boolean;
  /** false leaves the credit to the footer's Photo credits list. */
  credit?: boolean;
  /** Tap to see it large (components/PhotoViewer.tsx). Off for bleeds and photos inside links. */
  zoom?: boolean;
}

export function Photo({
  id,
  sizes,
  variant = 'plain',
  className,
  priority = false,
  caption = true,
  credit: showCredit = true,
  zoom = variant !== 'bleed',
}: PhotoProps) {
  const p = getPhoto(id);
  const src = photoSource(id);
  const credit = showCredit && p.credit && (
    <a className="credit" href={p.credit.source} target="_blank" rel="noopener">
      Photo: {p.credit.author}
      <span className="credit__licence">, {p.credit.license}</span>
    </a>
  );

  const img = (
    <img
      src={src.src}
      srcSet={src.srcSet}
      sizes={sizes}
      width={src.width}
      height={src.height}
      alt={p.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );

  return (
    <figure className={[variant, className].filter(Boolean).join(' ')}>
      <div className="frame">
        {zoom ? <a className="zoom" {...zoomLink(id)}>{img}</a> : img}
      </div>
      {variant === 'print' && (
        <figcaption>
          <span className="tag">{p.label}</span>
        </figcaption>
      )}
      {variant === 'print' && credit && <div className="print__credit">{credit}</div>}
      {variant === 'plain' && (caption || credit) && (
        <figcaption>
          {caption && <span>{p.label}</span>}
          {credit}
        </figcaption>
      )}
      {variant === 'bleed' && credit && <figcaption>{credit}</figcaption>}
    </figure>
  );
}
