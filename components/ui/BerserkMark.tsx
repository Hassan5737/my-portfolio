interface BerserkMarkProps {
  placement: "hero" | "contact" | "footer";
  className?: string;
}

/**
 * Decorative Brand of Sacrifice watermark. The mark is painted in the theme
 * accent through a CSS mask (with a radial edge fade) so its opacity can stay
 * low enough for AA text contrast on top of it.
 */
export function BerserkMark({ placement, className = "" }: BerserkMarkProps) {
  return (
    <span
      aria-hidden="true"
      data-berserk={placement}
      className={`berserk-mark pointer-events-none absolute aspect-[154/344] w-auto select-none ${className}`}
    />
  );
}
