import Link from "next/link";
import { profile } from "@/data/profile";
import { HireMeButton } from "@/components/site/HireMe";
import { LineMark } from "@/components/ui/BrandMark";

/**
 * An intro, not a billboard: the availability chip, two paragraphs in Hassan's
 * own words, two ways in. No portrait, no job-title tag, no stat block.
 */
const facts = [
  { label: "Based in", value: "Egypt" },
  { label: "Focus", value: "Blockchain & Web3, with backend engineering" },
  { label: "Core stack", value: "Solidity · Foundry · Ethereum · Go · PostgreSQL" },
  { label: "Also", value: "Teaching, testing, and the systems behind the contracts" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-6">
      <div className="mark-watermark pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2">
        <LineMark className="h-[380px] w-auto text-ink opacity-[0.06]" strokeWidth={1.1} />
      </div>
      <div className="shell">
        <div className="max-w-[42em]">
          <h1 id="hero-title" className="sr-only">
            {profile.name}
          </h1>

          <p className="text-[13px] text-muted">{profile.availability.join(" · ")}</p>

          {profile.heroIntro.map((paragraph, index) => (
            <p
              key={paragraph.slice(0, 24)}
              className={
                index === 0
                  ? "mt-4 text-[14px] leading-[22px] text-ink sm:text-[16px] sm:leading-[24px]"
                  : "mt-4 text-[14px] leading-[22px] text-muted sm:text-[16px] sm:leading-[24px]"
              }
            >
              {paragraph}
            </p>
          ))}

          <dl className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {facts.map((row) => (
              <div key={row.label}>
                <dt className="text-[12px] text-faint">{row.label}</dt>
                <dd className="mt-0.5 text-[14px] leading-[20px] text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <HireMeButton variant="hero" />
            <Link href="#work" className="btn-glass group">
              See the work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
