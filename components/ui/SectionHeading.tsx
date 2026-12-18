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
      className="grid gap-7 border-t border-line pt-8 lg:grid-cols-[1.05fr_0.75fr] lg:items-end lg:gap-16"
    >
      <div>
        <p className="eyebrow">{label}</p>
        <h2 id={id} className="section-title mt-5 max-w-[15em]">
          {title}
        </h2>
      </div>
      {intro ? (
        <p className="max-w-[35em] text-[16px] leading-[1.75] text-muted lg:justify-self-end lg:pb-1">
          {intro}
        </p>
      ) : null}
    </header>
  );
}
