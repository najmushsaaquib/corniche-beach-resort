'use client';

/**
 * The room tabs' icons, alive: each plays a small scene when its room is chosen (and again
 * on hover). The approach, Motion variants on Lucide's own paths, is ported from
 * lucide-animated (github.com/pqoqubbw/icons, MIT, © pqoqubbw); its cooking pot is the model
 * for ours. The bed, sofa and trees scenes are written here in the same pattern, on Lucide's
 * bed-double, sofa and trees paths (ISC). With reduced motion the icons stay still.
 */
import { useEffect, useRef } from 'react';
import { motion, useAnimation, useReducedMotion, type Variants } from 'motion/react';
import type { TourIcon as TourIconName } from '@/content/resort';

const EASE = [0.22, 0.61, 0.36, 1] as const;

const v = (play: Variants['play']): Variants => ({ rest: {}, play });

// Bed: the headboard settles into place, then the blanket is drawn across.
const BED = {
  head: v({ y: [-4, 0.8, 0], opacity: [0, 1, 1], transition: { duration: 0.75, ease: EASE } }),
  blanket: v({ pathLength: [0, 1], transition: { duration: 0.6, delay: 0.25, ease: EASE } }),
};

// Pot: the lid lifts open, holds a breath, and settles back.
const POT = {
  lid: v({
    y: [0, -3.2, -3.2, 0],
    rotate: [0, -12, -12, 0],
    transition: { duration: 1.2, times: [0, 0.3, 0.65, 1], ease: 'easeInOut' },
  }),
  body: v({ scale: [1, 1.05, 1], transition: { duration: 0.9, ease: 'easeInOut' } }),
};

// Sofa: the seat is set down, the back drops onto it, the legs come last.
const SOFA = {
  seat: v({ scale: [0.86, 1.03, 1], opacity: [0, 1, 1], transition: { duration: 0.55, ease: EASE } }),
  back: v({ y: [-5, 0.6, 0], opacity: [0, 1, 1], transition: { duration: 0.6, delay: 0.2, ease: EASE } }),
  legs: v({ scaleY: [0, 1], transition: { duration: 0.35, delay: 0.45, ease: EASE } }),
};

// Trees: a sea breeze, the two trees swaying out of step.
const TREES = {
  left: v({ rotate: [0, -7, 4, -2, 0], transition: { duration: 1.4, ease: 'easeInOut' } }),
  right: v({ rotate: [0, 6, -3.5, 1.5, 0], transition: { duration: 1.4, delay: 0.12, ease: 'easeInOut' } }),
};

export function TourIcon({
  name,
  active,
  hover,
  size = 24,
}: {
  name: TourIconName;
  /** Plays when this becomes true (the room is chosen). */
  active: boolean;
  /** Bump to play again (hover). */
  hover: number;
  size?: number;
}) {
  const controls = useAnimation();
  const still = useReducedMotion();
  const first = useRef(true);

  useEffect(() => {
    // Not on first load: the scene is for the moment a room is chosen or hovered.
    if (first.current) {
      first.current = false;
      return;
    }
    if (still || (!active && hover === 0)) return;
    controls.set('rest');
    controls.start('play');
  }, [active, hover, still, controls]);

  const g = (variants: Variants, origin: string) => ({
    variants,
    initial: 'rest' as const,
    animate: controls,
    style: { transformOrigin: origin, transformBox: 'view-box' as const },
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      overflow="visible"
    >
      {name === 'bed' && (
        <>
          <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
          <motion.g {...g(BED.head, '12px 10px')}>
            <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
            <path d="M12 4v6" />
          </motion.g>
          <motion.path d="M2 18h20" {...g(BED.blanket, '2px 18px')} />
        </>
      )}
      {name === 'cooking' && (
        <>
          <motion.g {...g(POT.body, '12px 17px')}>
            <path d="M2 12h20" />
            <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
          </motion.g>
          <motion.g {...g(POT.lid, '4px 8px')}>
            <path d="m4 8 16-4" />
            <path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" />
          </motion.g>
        </>
      )}
      {name === 'sofa' && (
        <>
          <motion.path {...g(SOFA.back, '12px 9px')} d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" />
          <motion.path
            {...g(SOFA.seat, '12px 16px')}
            d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"
          />
          <motion.g {...g(SOFA.legs, '12px 18px')}>
            <path d="M4 18v2" />
            <path d="M20 18v2" />
          </motion.g>
        </>
      )}
      {name === 'trees' && (
        <>
          <motion.g {...g(TREES.left, '7px 22px')}>
            <path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" />
            <path d="M7 16v6" />
          </motion.g>
          <motion.g {...g(TREES.right, '13px 22px')}>
            <path d="M13 19v3" />
            <path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" />
          </motion.g>
        </>
      )}
    </svg>
  );
}
