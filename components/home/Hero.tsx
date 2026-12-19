import Link from "next/link";
import { profile } from "@/data/profile";
import { IconArrowRight } from "@/components/ui/icons";
import { HeroOrbit } from "@/components/home/HeroOrbit";

/**
 * An intro, not a billboard: the availability chip, two paragraphs in Hassan's
 * own words, one way in. No portrait, no job-title tag, no stat block.
 */
const facts = [
  { label: "Based in", value: "Egypt" },
  { label: "Focus", value: "Blockchain & Web3, with backend engineering" },
  { label: "Core stack", value: "Solidity · Foundry · Ethereum · Go · PostgreSQL" },
  { label: "Also", value: "Teaching, testing, and the systems behind the contracts" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-6">
      <div className="shell relative">
        <HeroOrbit />
        <div className="relative">
          <h1 id="hero-title" className="sr-only">
            {profile.name}
          </h1>

          <div className="max-w-[42em]">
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
          </div>

          <dl className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
            {facts.map((row) => (
              <div key={row.label}>
                <dt className="text-[12px] text-faint">{row.label}</dt>
                <dd className="mt-0.5 text-[14px] leading-[20px] text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <Link
              href="#work"
              className="group inline-flex items-center gap-3 font-display text-[24px] font-medium leading-none tracking-[-0.03em] text-ink transition-colors duration-200 hover:text-accent sm:text-[26px]"
            >
              See the work
              <IconArrowRight className="h-[21px] w-[21px] text-muted transition duration-200 group-hover:translate-x-1 group-hover:text-accent" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
