import type { PhotoId } from '@/content/resort';
import { Photo } from './Photo';
import { Reveal } from './Reveal';

/**
 * Pinned prints laid over one another like photos on a table: the first is the large one,
 * the rest overlap its edges. Placement lives in CSS (.collage__item--N) so it can change
 * per screen size; this only orders them.
 */
export function Collage({ photos, className }: { photos: PhotoId[]; className?: string }) {
  return (
    <div className={['collage', className].filter(Boolean).join(' ')} data-zoom-group="">
      {photos.map((id, i) => (
        <Reveal key={id} delay={i * 90} className={`collage__item collage__item--${i}`}>
          <Photo
            id={id}
            variant="print"
            sizes={i === 0 ? '(min-width: 960px) 52vw, 92vw' : '(min-width: 960px) 26vw, 46vw'}
          />
        </Reveal>
      ))}
    </div>
  );
}
