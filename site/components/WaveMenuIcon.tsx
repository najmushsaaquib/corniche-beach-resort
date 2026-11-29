/**
 * The menu button's three lines, drawn as three different waves to echo the sea in the opening
 * film: a long swell, a fuller wave and a short ripple, each thinning to nothing at its right
 * end, the way a wave runs out on sand. In motion each one is a tide: it washes away to the
 * right, then rolls back in from the left, out of step with the others. They play when the page
 * opens and while the button is hovered or pressed (styles/site.css, .wavemenu); reduced motion
 * keeps them still. Written from scratch: a plain SVG and a CSS keyframe, nothing to port.
 */
export function WaveMenuIcon() {
  return (
    <svg
      className="wavemenu"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="wavemenu-fade"
          gradientUnits="userSpaceOnUse"
          x1="2"
          y1="0"
          x2="23"
          y2="0"
        >
          <stop offset="0" stopColor="currentColor" />
          <stop offset="0.6" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <g stroke="url(#wavemenu-fade)" strokeWidth="1.3" strokeLinecap="round">
        <path
          className="wavemenu__line wavemenu__line--1"
          pathLength={1}
          d="M2 7.3 C 4.6 5.3, 6.6 5.3, 9 7 S 13.6 8.7, 16.2 7 S 19.8 5.8, 22 6.8"
        />
        <path
          className="wavemenu__line wavemenu__line--2"
          pathLength={1}
          d="M2.5 12.6 C 5 9.8, 7.8 9.8, 10.2 12.1 S 15 14.5, 17.4 12.1 S 20.8 10.6, 22.5 11.6"
        />
        <path
          className="wavemenu__line wavemenu__line--3"
          pathLength={1}
          d="M5.5 17.3 C 7.4 15.9, 9.4 15.9, 11.4 17.1 S 15.3 18.4, 17.3 17.1 S 19.7 16.2, 21 16.8"
        />
      </g>
    </svg>
  );
}
