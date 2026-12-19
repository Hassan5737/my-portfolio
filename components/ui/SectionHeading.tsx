import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
}

/** A plain title and one line of context. No kicker, no chip, no rule. */
export function SectionHeading({ title, intro, id }: SectionHeadingProps) {
  return (
    <header>
      <h2 id={id} className="display text-[24px] font-semibold leading-[32px] sm:text-[20px] sm:leading-[30px]">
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
