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
    <details className={`group border-t border-line ${className}`} open={defaultOpen}>
      <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
            {summary}
          </span>
          {meta ? (
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
              {meta}
            </span>
          ) : null}
        </span>
        <span
          aria-hidden="true"
          className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-ink transition duration-300 group-open:rotate-45 group-hover:border-accent/60 group-hover:text-accent"
        >
          <span className="absolute h-px w-2.5 bg-current" />
          <span className="absolute h-2.5 w-px bg-current" />
        </span>
      </summary>
      <div className="pb-2">{children}</div>
    </details>
  );
}
