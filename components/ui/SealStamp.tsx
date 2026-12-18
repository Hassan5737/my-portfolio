interface SealStampProps {
  className?: string;
}

/**
 * The hero's one motion moment: a verification seal that lands once, on first
 * view, and stays put. Pure SVG plus CSS keyframes, so it costs no JavaScript
 * and no extra request. Decorative: the same fact is written in the caption
 * beside it, so the whole thing is hidden from assistive tech.
 */
export function SealStamp({ className = "" }: SealStampProps) {
  return (
    <span aria-hidden="true" className={`seal-stamp ${className}`}>
      <span className="seal-ripple" />
      <svg viewBox="0 0 120 120" className="seal-face" role="presentation">
        <circle cx="60" cy="60" r="54" className="seal-ring-outer" />
        <text x="60" y="43" className="seal-word" textAnchor="middle">
          VERIFIED
        </text>
        <path
          d="M45 60.5l10.5 10.5L77 48.5"
          className="seal-check"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="60" y="80" className="seal-word" textAnchor="middle">
          SEPOLIA
        </text>
      </svg>
    </span>
  );
}
