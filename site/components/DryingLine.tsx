'use client';

/**
 * Phones: prints pegged to a drying line, as in a darkroom (Hanger.tsx shows it below 900px
 * and keeps the desktop layouts for wider screens). Written from scratch with Motion
 * (motion.dev, MIT): the 21st.dev "Hanging Polaroid Image Carousel" that inspired the idea
 * publishes no source, so nothing here is ported.
 *
 * The physics, kept honest and small:
 * - The strip is dragged (or stepped with the buttons and arrow keys) and comes to rest
 *   with one print whole in the centre, its neighbours peeking in at both edges (a touch
 *   smaller and softer, the strip's edges dissolving) so it's plain there is more to see. A flick carries: the strip coasts
 *   with the speed it was let go at, then settles on the print nearest where it would stop.
 * - Each print hangs from a single peg, so it hangs plumb at rest and swings only from
 *   motion: its tilt is a damped spring chasing the strip's speed. Moving the strip left
 *   leaves each print's lower edge trailing to the right, and when the strip stops, the
 *   spring carries it through a swing or two before it settles.
 * - Prints differ a little in weight and stiffness, so they never swing in step.
 * - The string is a quadratic curve anchored at both edges of the screen. It sags under
 *   the prints, sags further while the strip is held, and each print rides at the
 *   string's height wherever it is.
 * With reduced motion the strip still drags and steps, but nothing swings or sags.
 */
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { photo as getPhoto, type PhotoId } from '@/content/resort';
import { landing, restingX, sagAt } from '@/lib/line';
import { photoSource } from '@/lib/photo';
import { zoomLink } from '@/lib/viewer';

/** Where the string sits below the top of the stage, in px. */
const STRING_TOP = 30;
/** Tilt per px/s of strip speed, and its limit, in degrees. */
const SWING_PER_SPEED = 0.0055;
const SWING_MAX = 9;
/** Each print's own weight and stiffness, cycled: [mass, stiffness, damping]. */
const PRINT_FEEL: [number, number, number][] = [
  [1, 70, 5.5],
  [1.45, 52, 6.5],
  [0.8, 88, 4.6],
  [1.2, 60, 7.2],
  [0.92, 78, 5],
  [1.3, 56, 5.8],
  [0.86, 84, 6.8],
];
/** Each print's resting angle and drop, so the line looks hung by hand, not set by machine. */
const REST = [-1.6, 1.1, -0.5, 1.8, -1.2, 0.6, -2, 1.3];
const DROP = [0, 6, 2, 9, 4, 1, 7, 3];

interface Geometry {
  stage: MotionValue<number>;
  step: MotionValue<number>;
  width: MotionValue<number>;
}

function Print({
  id,
  index,
  x,
  swing,
  sag,
  geo,
  still,
}: {
  id: PhotoId;
  index: number;
  x: MotionValue<number>;
  swing: MotionValue<number>;
  sag: MotionValue<number>;
  geo: Geometry;
  still: boolean;
}) {
  const [mass, stiffness, damping] = PRINT_FEEL[index % PRINT_FEEL.length];
  const tilt = useSpring(swing, { mass, stiffness, damping });
  const rest = REST[index % REST.length];
  const drop = DROP[index % DROP.length];
  const rotate = useTransform(tilt, (t) => rest + (still ? 0 : t));
  const y = useTransform(
    [x, sag, geo.stage, geo.step, geo.width],
    ([xv, s, stage, step, width]: number[]) => {
      if (!stage) return 0;
      const peg = xv + index * step + width / 2;
      return drop + sagAt(Math.max(0, Math.min(1, peg / stage)), s);
    },
  );
  // How far this print is from the centre of the stage, in prints (0 when it rests there).
  // Neighbours step back a little: slightly smaller and softer, never blurred.
  const away = useTransform(
    [x, geo.stage, geo.step, geo.width],
    ([xv, stage, step, width]: number[]) =>
      step ? Math.min(1, Math.abs(xv + index * step + width / 2 - stage / 2) / step) : 0,
  );
  const scale = useTransform(away, (d) => (still ? 1 : 1 - d * 0.06));
  const opacity = useTransform(away, (d) => 1 - d * 0.35);
  const p = getPhoto(id);
  const src = photoSource(id);

  return (
    <li className="line__slot">
      <motion.figure className="line__print" style={{ y, rotate, scale, opacity }}>
        <span className="line__peg" aria-hidden="true" />
        <a className="zoom" {...zoomLink(id)} draggable={false}>
          <img
            src={src.small}
            srcSet={src.srcSet}
            sizes="(min-width: 760px) 300px, 66vw"
            width={src.width}
            height={src.height}
            alt={p.alt}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </a>
        <figcaption>{p.label}</figcaption>
      </motion.figure>
    </li>
  );
}

export function DryingLine({ photos, label }: { photos: PhotoId[]; label: string }) {
  const still = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  const x = useMotionValue(0);
  const speed = useVelocity(x);
  const swing = useTransform(speed, (v) => Math.max(-SWING_MAX, Math.min(SWING_MAX, v * SWING_PER_SPEED)));
  const restingSag = useMotionValue(16);
  const sag = useSpring(restingSag, { stiffness: 120, damping: 14 });
  const geo: Geometry = {
    stage: useMotionValue(0),
    step: useMotionValue(0),
    width: useMotionValue(0),
  };

  // A drag must only move the line: a click that ends a drag never opens the viewer.
  const dragged = useRef(false);

  const [at, setAt] = useState(0);
  const [bounds, setBounds] = useState({ left: 0, right: 0, edge: 0, step: 0 });

  // Measure the stage and a print, and keep the strip resting on the
  // current print whenever the screen changes size.
  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;
    const measure = () => {
      const first = track.firstElementChild as HTMLElement | null;
      if (!first) return;
      const width = first.offsetWidth;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = width + gap;
      const w = stage.clientWidth;
      // Rest with a print centred, so the neighbours peek in on both sides.
      const edge = Math.round((w - width) / 2);
      geo.stage.set(w);
      geo.step.set(step);
      geo.width.set(width);
      restingSag.set(Math.max(12, Math.min(34, w * 0.03)));
      setBounds({ left: restingX(photos.length - 1, edge, step), right: edge, edge, step });
      setAt((k) => {
        x.set(restingX(k, edge, step));
        return k;
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
    // The motion values are stable for the life of the component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photos.length]);

  const go = useCallback(
    (k: number, velocity = 0) => {
      const to = Math.max(0, Math.min(photos.length - 1, k));
      setAt(to);
      animate(
        x,
        restingX(to, bounds.edge, bounds.step),
        still
          ? { duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }
          : { type: 'spring', stiffness: 90, damping: 21, mass: 1.15, velocity },
      );
    },
    [bounds, photos.length, still, x],
  );

  // When the viewer closes on another photo of this line, bring that print to the centre.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const settle = (event: Event) => {
      const slot = (event.target as Element).closest('.line__slot');
      const k = Array.from(track.children).indexOf(slot as Element);
      if (k >= 0) go(k);
    };
    track.addEventListener('viewer:settle', settle);
    return () => track.removeEventListener('viewer:settle', settle);
  }, [go]);

  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') go(at + 1);
    else if (event.key === 'ArrowLeft') go(at - 1);
    else return;
    event.preventDefault();
  };

  return (
    <div
      className="line"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKey}
      data-zoom-group=""
    >
      <div ref={stageRef} className="line__stage">
        <svg className="line__string" aria-hidden="true">
          <StringPath sag={sag} stage={geo.stage} />
        </svg>
        <motion.ul
          ref={trackRef}
          className="line__track"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: bounds.left, right: bounds.right }}
          dragElastic={0.14}
          dragMomentum={false}
          onPointerDownCapture={() => {
            dragged.current = false;
          }}
          onClickCapture={(event) => {
            if (!dragged.current) return;
            event.preventDefault();
            event.stopPropagation();
          }}
          onDragStart={() => {
            dragged.current = true;
            if (!still) restingSag.set(restingSag.get() * 1.7);
          }}
          onDragEnd={(_, info) => {
            if (!still) restingSag.set(restingSag.get() / 1.7);
            go(landing(x.get(), info.velocity.x, bounds.edge, bounds.step, photos.length), info.velocity.x);
          }}
        >
          {photos.map((id, i) => (
            <Print key={id} id={id} index={i} x={x} swing={swing} sag={sag} geo={geo} still={still} />
          ))}
        </motion.ul>
      </div>
      <div className="wrap line__controls">
        <p className="line__count" aria-live="polite">
          <span>{String(at + 1).padStart(2, '0')}</span> / {String(photos.length).padStart(2, '0')}
        </p>
        <div className="line__buttons">
          <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous photo">
            <ArrowLeft size={18} strokeWidth={1.25} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(at + 1)}
            disabled={at === photos.length - 1}
            aria-label="Next photo"
          >
            <ArrowRight size={18} strokeWidth={1.25} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

/** The string itself: anchored at both edges, its middle pulled down by the sag. */
function StringPath({ sag, stage }: { sag: MotionValue<number>; stage: MotionValue<number> }) {
  const d = useTransform([sag, stage], ([s, w]: number[]) => {
    const top = STRING_TOP;
    return `M 0 ${top} Q ${w / 2} ${top + 2 * s} ${w} ${top}`;
  });
  return <motion.path d={d} />;
}
