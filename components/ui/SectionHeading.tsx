import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
}

/** A plain title and one line of context. No kicker, no chip, no rule. */
export function SectionHeading({ title, intro, id }: SectionHeadingProps) {
  return (
    <header data-reveal className="max-w-[44em]">
      <h2 id={id} className="display text-[27px] leading-[1.12] sm:text-[32px] lg:text-[34px]">
        {title}
      </h2>
      {intro ? (
        <p className="mt-3 max-w-[42em] text-[15px] leading-[1.75] text-muted sm:text-[15.5px]">
          {intro}
        </p>
      ) : null}
    </header>
  );
}
