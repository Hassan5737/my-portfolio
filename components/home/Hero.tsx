import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import { HireMeButton } from "@/components/site/HireMe";
import { IconArrowDown } from "@/components/ui/icons";
import { SealStamp } from "@/components/ui/SealStamp";
import { GitHubStreak } from "@/components/ui/GitHubStreak";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-14 pt-8 sm:pt-10 lg:pb-20 lg:pt-14">
      <div className="shell">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="min-w-0">
            <p className="label rise">{profile.role}</p>

            <h1
              id="hero-title"
              className="display rise rise-1 mt-5 text-[44px] leading-[1.0] sm:text-[60px] lg:text-[70px] xl:text-[76px]"
            >
              {profile.heroLine.lead}{" "}
              <span className="serif-accent">{profile.heroLine.accent}</span>
            </h1>

            <p className="rise rise-2 mt-6 max-w-[33em] text-[16.5px] leading-[1.75] text-muted sm:text-[17.5px]">
              <span className="text-ink">{profile.heroOpening}</span> {profile.heroSupport}
            </p>

            <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3">
              <HireMeButton variant="hero" />
              <Link href="#work" className="btn-glass group">
                See the work
                <IconArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" />
              </Link>
            </div>

            <p className="rise rise-3 mt-7 text-[13.5px] leading-relaxed text-muted">
              <span
                aria-hidden="true"
                className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-accent align-middle"
              />
              {profile.availability.join(" · ")}
            </p>

            <dl className="rise rise-4 mt-10 flex flex-wrap gap-x-10 gap-y-6">
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-[26px] font-medium leading-none tracking-[-0.02em] text-ink">
                      {stat.value}
                    </span>
                    <span className="mt-2 block text-[12.5px] leading-snug text-muted">
                      {stat.label}
                    </span>
                    <span className="mt-0.5 block text-[12px] leading-snug text-faint">
                      {stat.detail}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="soft-in mx-auto w-full max-w-[300px] sm:max-w-[318px] lg:ml-auto lg:mr-0">
          <figure className="relative">
            <div className="relative rounded-[26px] border border-line bg-surface p-2 shadow-[var(--shadow-card)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[19px] bg-raised">
                <Image
                  src="/images/portrait-hero.webp"
                  alt="Hassan Ahmed Hassan in a black suit, standing in front of a staircase"
                  width={960}
                  height={1280}
                  priority
                  sizes="(min-width: 1024px) 390px, 88vw"
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>
              <SealStamp className="right-2 top-2 sm:-right-7 sm:-top-7" />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-3 px-1">
              <span className="font-mono text-[11px] text-faint">{profile.location} · remote-friendly</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-faint">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                Sepolia · verified
              </span>
            </figcaption>
          </figure>

          <GitHubStreak className="mt-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
