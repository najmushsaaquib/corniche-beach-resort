import type { ReactNode } from 'react';
import type { PhotoId } from '@/content/resort';
import { DryingLine } from './DryingLine';

/**
 * A group of prints. On wider screens the children are laid out by className (a wall, a
 * spread, a gallery grid). On phones the same photos hang on a drying line with real spring
 * physics instead (DryingLine.tsx): drag or fling the strip and each print swings on its own
 * peg, then settles. The old scroll-driven CSS swing stuttered on phones, so it's gone.
 */
export function Hanger({
  className,
  label,
  photos,
  children,
}: {
  className?: string;
  label: string;
  photos: PhotoId[];
  children: ReactNode;
}) {
  return (
    <>
      <div className={['hanger', className].filter(Boolean).join(' ')} role="group" aria-label={label} data-zoom-group="">
        {children}
      </div>
      <div className="hanger__line">
        <DryingLine photos={photos} label={label} />
      </div>
    </>
  );
}
