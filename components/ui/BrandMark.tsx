/** Preview only: the rune drawn two ways, for picking one. */

const paths = (
  <>
    <path d="M10 0v32" />
    <path d="M10 0 0 6.75 10 14.65 20 6.75Z" />
    <path d="M10 14.65 0 23 10 32 20 23Z" />
  </>
);

export function LineMark({
  className = "",
  strokeWidth = 1.6,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 20 32"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      {paths}
    </svg>
  );
}

/** Brush ink: three uneven passes pushed through turbulence, so the edges tear. */
export function InkMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 32" aria-hidden="true" fill="none" stroke="currentColor" className={className}>
      <defs>
        <filter id="rune-rough" x="-60%" y="-30%" width="220%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.07 0.13" numOctaves="3" seed="23" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#rune-rough)" strokeLinejoin="miter">
        <g strokeWidth="2.5" strokeLinecap="round">
          {paths}
        </g>
        <g strokeWidth="1.2" strokeLinecap="round" opacity="0.75" transform="translate(0.5 0.4)">
          {paths}
        </g>
        <g strokeWidth="0.7" opacity="0.5" transform="translate(-0.4 -0.3)">
          {paths}
        </g>
      </g>
    </svg>
  );
}
