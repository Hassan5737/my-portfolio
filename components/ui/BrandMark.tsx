/**
 * Hassan's mark, drawn as geometry rather than traced: a stem with a kite
 * above and below it, so it stays sharp at any size. Stroked in currentColor,
 * which means the theme decides its weight of ink.
 */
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
      <path d="M10 0v32" />
      <path d="M10 0 0 6.75 10 14.65 20 6.75Z" />
      <path d="M10 14.65 0 23 10 32 20 23Z" />
    </svg>
  );
}
