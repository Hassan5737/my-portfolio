/**
 * A small rune mark drawn from geometry, not traced from any one drawing: a
 * vertical stem with a kite above and below it. It sits at signature size and
 * takes the colour of whatever it is placed in.
 */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 32"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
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
