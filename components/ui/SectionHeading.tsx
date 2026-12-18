import type { ReactNode } from "react";

interface SectionHeadingProps {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
}

export function SectionHeading({ label, title, intro, id }: SectionHeadingProps) {
  return (
    <header
      data-reveal
      className="grid gap-6 lg:grid-cols-[1.05fr_0.85fr] lg:items-end lg:gap-16"
    >
      <div>
        <p className="label">{label}</p>
        <h2
          id={id}
          className="display mt-4 max-w-[16em] text-[32px] leading-[1.06] sm:text-[40px] lg:text-[44px]"
        >
          {title}
        </h2>
      </div>
      {intro ? (
        <p className="max-w-[34em] text-[15.5px] leading-[1.75] text-muted lg:justify-self-end lg:pb-1">
          {intro}
        </p>
      ) : null}
    </header>
  );
}
