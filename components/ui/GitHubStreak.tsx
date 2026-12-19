import { contributionSummary, contributionWeeks, type ContributionLevel } from "@/data/contributions";

const levelClass: Record<ContributionLevel, string> = {
  0: "bg-line",
  1: "bg-accent opacity-30",
  2: "bg-accent opacity-45",
  3: "bg-accent opacity-70",
  4: "bg-accent",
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
      className={`rounded-[18px] border border-line bg-surface p-4 ${className}`}
      aria-label={`GitHub activity: ${total} contributions in the last 12 months, current streak ${contributionSummary.currentStreak} days`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <figcaption className="label">GitHub</figcaption>
        <a
          href={`https://github.com/${contributionSummary.login}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] text-faint transition hover:text-accent"
        >
          @{contributionSummary.login}
        </a>
      </div>

      <p className="mt-2 flex items-baseline gap-1.5">
        <span className="font-display text-[19px] font-medium leading-none tracking-[-0.02em] text-ink">
          {total}
        </span>
        <span className="text-[12.5px] text-muted">contributions in the last year</span>
      </p>

      <div aria-hidden="true" className="mt-3">
        <div
          className="grid w-full gap-[2px]"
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
                className={`aspect-square rounded-[1.5px] ${levelClass[day.level]}`}
                title={`${day.count} on ${day.date}`}
              />
            )),
          )}
        </div>

        <div className="relative mt-1.5 h-3">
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
      </div>

      <p className="mt-1 font-mono text-[10.5px] leading-relaxed text-faint">
        {contributionSummary.currentStreak}-day streak · longest{" "}
        {contributionSummary.longestStreak}
      </p>
    </figure>
  );
}
