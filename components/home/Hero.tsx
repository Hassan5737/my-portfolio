import Link from "next/link";
import { profile } from "@/data/profile";
import { HireMeButton } from "@/components/site/HireMe";
import { IconArrowDown } from "@/components/ui/icons";

/**
 * An intro, not a billboard: the availability chip, two paragraphs in Hassan's
 * own words, two ways in. No portrait, no job-title tag, no stat block.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-6 pt-10 sm:pt-12 lg:pt-16">
      <div className="shell">
        <div className="max-w-[46em]">
          <p className="text-[13px] text-muted">{profile.availability.join(" · ")}</p>

          <h1
            id="hero-title"
            className="display mt-7 text-[30px] leading-[1.16] sm:text-[36px] lg:text-[40px]"
          >
            {profile.heroLine.lead}{" "}
            <span className="accent-text">{profile.heroLine.accent}</span>
          </h1>

          <p className="mt-6 max-w-[42em] text-[17px] leading-[1.78] text-ink sm:text-[18.5px]">
            {profile.heroOpening} {profile.heroSupport}
          </p>

          <p className="mt-4 max-w-[44em] text-[15.5px] leading-[1.8] text-muted sm:text-[16.5px]">
            {profile.bio.lead[1]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <HireMeButton variant="hero" />
            <Link href="#work" className="btn-glass group">
              See the work
              <IconArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
