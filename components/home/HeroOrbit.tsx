import type { CSSProperties } from "react";

/**
 * The chain, kept quiet: two faint orbits beside the intro with a short chain
 * of blocks drifting along them. Pure CSS - no canvas, no WebGL, no script -
 * so it costs a compositor layer and nothing else. It only exists from 1024px
 * up, and it stops moving when the reader asks for less motion.
 */
const outer = [
  { delay: "0s", still: "18%" },
  { delay: "-3.9s", still: "23.6%" },
  { delay: "-7.8s", still: "29.2%" },
  { delay: "-11.7s", still: "34.8%" },
];

const inner = [
  { delay: "0s", still: "58%" },
  { delay: "-18s", still: "84%" },
];

export function HeroOrbit() {
  return (
    <div
      aria-hidden
      className="hero-orbit pointer-events-none absolute inset-x-0 top-0 hidden h-[480px] lg:block"
    >
      <svg
        viewBox="0 0 960 480"
        className="absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        <ellipse
          cx="820"
          cy="150"
          rx="138"
          ry="136"
          stroke="currentColor"
          strokeOpacity="0.13"
          vectorEffect="non-scaling-stroke"
        />
        <ellipse
          cx="820"
          cy="150"
          rx="86"
          ry="84"
          stroke="currentColor"
          strokeOpacity="0.07"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {outer.map((block) => (
        <span
          key={`outer-${block.delay}`}
          className="orbit-run"
          style={
            {
              animationDelay: block.delay,
              offsetDistance: block.still,
            } as CSSProperties
          }
        >
          <span className="orbit-block" />
        </span>
      ))}

      {inner.map((block) => (
        <span
          key={`inner-${block.delay}`}
          className="orbit-run orbit-run-inner"
          style={
            {
              animationDelay: block.delay,
              offsetDistance: block.still,
            } as CSSProperties
          }
        >
          <span className="orbit-block orbit-block-sm" />
        </span>
      ))}
    </div>
  );
}
