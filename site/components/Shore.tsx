/**
 * Small things found where the sea meets the sand, drawn by hand for this site: the surf's edge
 * where the hero's sea gives way to the sand-coloured page, a sea star, and a few ghost-crab
 * holes ringed with the little sand pellets the crabs leave. Used sparingly, only where the page
 * is meant to read as beach. All decorative (aria-hidden).
 */

/** The surf's last reach: shallow water, a lace of foam, wet sand, then the page's dry sand. */
export function ShoreEdge({ className }: { className?: string }) {
  const edge =
    'M-60 50 L0 50 C 120 36 210 60 340 48 S 560 32 700 46 S 930 62 1060 44 S 1300 36 1440 48 L1500 48';
  // The wrapper is what moves (a plain box the compositor can slide); the SVG inside is drawn once.
  return (
    <div className={['shore-edge', className].filter(Boolean).join(' ')} aria-hidden="true">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="shore-wet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.3" stopColor="#a9cbc0" stopOpacity="0.55" />
            <stop offset="0.44" stopColor="#d9c7a4" stopOpacity="0.96" />
            <stop offset="0.62" stopColor="#e9dbc3" />
            <stop offset="0.8" stopColor="#f3e9d8" />
          </linearGradient>
          {/* Ragged, uneven edges: the lines are pushed about by noise, so nothing reads as drawn. */}
          <filter id="shore-rough" x="-6%" y="-60%" width="112%" height="220%">
            <feTurbulence type="fractalNoise" baseFrequency="0.018 0.11" numOctaves="3" seed="7" />
            <feDisplacementMap
              in="SourceGraphic"
              scale="8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
            <feGaussianBlur stdDeviation="0.8" />
          </filter>
          {/* Foam breaks into lace: noise decides where it is thick and where it thins to nothing. */}
          <filter id="shore-lace" x="-6%" y="-100%" width="112%" height="300%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035 0.25"
              numOctaves="2"
              seed="3"
              result="n"
            />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.6 -0.9"
              result="holes"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="n"
              scale="12"
              xChannelSelector="R"
              yChannelSelector="G"
              result="moved"
            />
            <feComposite in="moved" in2="holes" operator="in" />
            <feGaussianBlur stdDeviation="0.6" />
          </filter>
          <filter id="shore-haze" x="-5%" y="-100%" width="110%" height="300%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <g className="shore-edge__wash">
          <path d={`${edge} V150 H-60 Z`} fill="url(#shore-wet)" filter="url(#shore-rough)" />
          <path
            d={edge}
            fill="none"
            stroke="#fffaf0"
            strokeOpacity="0.28"
            strokeWidth="14"
            filter="url(#shore-haze)"
          />
          <path
            d={edge}
            fill="none"
            stroke="#fffaf0"
            strokeOpacity="0.85"
            strokeWidth="5"
            filter="url(#shore-lace)"
          />
        </g>
      </svg>
    </div>
  );
}

/** A sea star, sun-faded, lying on the sand. */
export function SeaStar({ className }: { className?: string }) {
  const arms = [0, 72, 144, 216, 288];
  return (
    <svg
      className={['seastar', className].filter(Boolean).join(' ')}
      viewBox="-24 -24 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="#c4825a">
        {arms.map((a) => (
          <path
            key={a}
            d="M-5.2 0 C -4.6 -9 -1.9 -18.5 0 -21 C 1.9 -18.5 4.6 -9 5.2 0 Z"
            transform={`rotate(${a + (a % 144 ? 3 : -2)})`}
          />
        ))}
        <circle r="6.2" />
      </g>
      {/* Sun on the centre, shade towards the tips. */}
      <circle r="9" fill="#e2a87a" opacity="0.45" />
      <circle r="21" fill="none" stroke="#9a5d3c" strokeOpacity="0.18" strokeWidth="6" />
      <g fill="#f6e3cc" opacity="0.55">
        {arms.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <circle cy="-6" r="0.9" />
            <circle cy="-10" r="0.8" />
            <circle cy="-14" r="0.65" />
            <circle cy="-17.5" r="0.5" />
          </g>
        ))}
        <circle r="1.1" />
      </g>
    </svg>
  );
}

/** A few crab holes and the faint scatter of grains around them, placed by the parent. */
export function SandBits({ className }: { className?: string }) {
  return (
    <div className={['sandbits', className].filter(Boolean).join(' ')} aria-hidden="true">
      <SeaStar className="sandbits__star" />
      <span className="sandbits__hole sandbits__hole--1" />
      <span className="sandbits__hole sandbits__hole--2" />
      <span className="sandbits__hole sandbits__hole--3" />
      <span className="sandbits__hole sandbits__hole--4" />
    </div>
  );
}
