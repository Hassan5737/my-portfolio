import { contributionSummary, contributionWeeks, type ContributionLevel } from "@/data/contributions";

/**
 * The contribution calendar, drawn the way Anwar's own portfolio draws it:
 * no card, month labels above, weekday labels on the left, cells shaded in the
 * page ink so the density reads as data rather than decoration.
 */
const levelOpacity: Record<ContributionLevel, number> = {
  0: 0.07,
  1: 0.18,
  2: 0.34,
  3: 0.58,
  4: 1,
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function monthLabels() {
  const labels: { index: number; label: string }[] = [];
  contributionWeeks.forEach((week, index) => {
    const first = week[0];
    if (!first) return;
    const month = Number(first.date.slice(5, 7)) - 1;
    const previous = labels[labels.length - 1];
    if (previous && index - previous.index < 4) return;
    if (!previous || previous.label !== months[month]) {
      labels.push({ index, label: months[month] });
    }
  });
  const last = labels[labels.length - 1];
  if (last && contributionWeeks.length - last.index < 3) labels.pop();
  return labels;
}

export function GitHubStreak({ className = "" }: { className?: string }) {
  const labels = monthLabels();
  const total = contributionSummary.total.toLocaleString("en-US");

  return (
    <figure
      className={`max-w-[660px] ${className}`}
      aria-label={`GitHub activity for ${contributionSummary.login}: ${total} contributions in the last 12 months, current streak ${contributionSummary.currentStreak} days, longest ${contributionSummary.longestStreak} days`}
    >
      <div className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:overflow-visible sm:px-0">
      <div className="flex min-w-[520px] gap-2.5 sm:min-w-0">
        <div
          aria-hidden="true"
          className="grid w-7 shrink-0 grid-rows-7 gap-[2px] sm:gap-[3px] pb-[1px] pt-[19px] font-mono text-[9.5px] leading-none text-faint"
          style={{ gridTemplateRows: "repeat(7, minmax(0, 1fr))" }}
        >
          <span />
          <span>Mon</span>
          <span />
          <span>Wed</span>
          <span />
          <span>Fri</span>
          <span />
        </div>

        <div className="min-w-0 flex-1">
          <div className="relative h-3.5" aria-hidden="true">
            {labels.map(({ index, label }) => (
              <span
                key={`${label}-${index}`}
                className="absolute top-0 font-mono text-[9.5px] leading-none text-faint"
                style={{ left: `${(index / contributionWeeks.length) * 100}%` }}
              >
                {label}
              </span>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="mt-1 grid gap-[2px] sm:gap-[3px]"
            style={{
              gridTemplateColumns: `repeat(${contributionWeeks.length}, minmax(0, 1fr))`,
              gridTemplateRows: "repeat(7, minmax(0, 1fr))",
              gridAutoFlow: "column",
            }}
          >
            {contributionWeeks.flatMap((week) =>
              week.map((day) => (
                <span
                  key={day.date}
                  title={`${day.count} on ${day.date}`}
                  className="aspect-square rounded-[2px]"
                  style={{
                    background: `color-mix(in srgb, var(--ink) ${levelOpacity[day.level] * 100}%, transparent)`,
                  }}
                />
              )),
            )}
          </div>
        </div>
      </div>
      </div>

      <figcaption className="mt-3 font-mono text-[11px] leading-relaxed text-faint">
        <span className="text-ink">{total}</span> contributions in the last year
        <span aria-hidden="true"> · </span>
        longest streak {contributionSummary.longestStreak} days
      </figcaption>
    </figure>
  );
}
