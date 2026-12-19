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
            className="display mt-6 text-[30px] leading-[1.15] sm:text-[34px] lg:text-[38px]"
          >
            {profile.name.split(" ").slice(0, 2).join(" ")}
          </h1>

          <p className="mt-4 max-w-[38em] text-[16px] leading-[1.7] text-muted sm:text-[17px]">
            {profile.heroOpening}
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
