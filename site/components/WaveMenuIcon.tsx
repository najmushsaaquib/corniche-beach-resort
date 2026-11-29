/**
 * The menu button's three lines, drawn as waves to echo the sea in the opening film. Each is
 * a long, even ripple seen through a narrow window; sliding it by one wavelength loops
 * seamlessly, so the waves drift. They drift for a few seconds when the page opens and while
 * the button is hovered or pressed (styles/site.css, .wavemenu); reduced motion keeps them still.
 * Written from scratch: a plain SVG and a CSS keyframe, nothing to port.
 */
const WAVE = 10; // wavelength in px (viewBox units)
const ripple = (y: number, amp: number) => {
  let d = `M ${-WAVE * 2} ${y}`;
  for (let i = 0; i < 12; i++) d += ` q ${WAVE / 4} ${i % 2 ? amp : -amp} ${WAVE / 2} 0`;
  return d;
};

export function WaveMenuIcon() {
  return (
    <svg className="wavemenu" viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <defs>
        <clipPath id="wavemenu-window">
          <rect x="2" y="2" width="20" height="20" rx="1" />
        </clipPath>
      </defs>
      <g clipPath="url(#wavemenu-window)" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
        <path className="wavemenu__line wavemenu__line--1" d={ripple(6.5, 1.4)} />
        <path className="wavemenu__line wavemenu__line--2" d={ripple(12, 1.6)} />
        <path className="wavemenu__line wavemenu__line--3" d={ripple(17.5, 1.4)} />
      </g>
    </svg>
  );
}
