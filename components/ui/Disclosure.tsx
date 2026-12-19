import type { ReactNode } from "react";

interface DisclosureProps {
  summary: string;
  meta?: string;
  children: ReactNode;
  className?: string;
  defaultOpen?: boolean;
}

export function Disclosure({
  summary,
  meta,
  children,
  className = "",
  defaultOpen = false,
}: DisclosureProps) {
  return (
    <details className={`group ${className}`} open={defaultOpen}>
      <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 rounded-[14px] border border-line px-4 py-3.5 transition hover:border-accent [&::-webkit-details-marker]:hidden">
        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-[14.5px] font-medium text-ink">{summary}</span>
          {meta ? <span className="font-mono text-[11.5px] text-faint">{meta}</span> : null}
        </span>
        <span
          aria-hidden="true"
          className="relative grid h-6 w-6 shrink-0 place-items-center text-muted transition duration-300 group-open:rotate-45 group-hover:text-accent"
        >
          <span className="absolute h-px w-3 bg-current" />
          <span className="absolute h-3 w-px bg-current" />
        </span>
      </summary>
      <div className="pt-6">{children}</div>
    </details>
  );
}
