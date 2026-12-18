import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import { HireMeButton } from "@/components/site/HireMe";
import { IconArrowDown } from "@/components/ui/icons";

const featuredNames = [
  "CrowdFund",
  "Three Key Vault",
  "English Auction",
  "Token Vesting",
  "EduFlow · Go backend",
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="bg-ledger pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0 opacity-90">
        <span className="aurora-blob aurora-blob-1" />
        <span className="aurora-blob aurora-blob-2" />
        <span className="aurora-blob aurora-blob-3" />
      </div>

      <div className="relative mx-auto max-w-shell px-5 pb-10 pt-10 sm:px-8 sm:pt-14 lg:px-14 lg:pb-12 lg:pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 xl:gap-[72px]">
          <div>
            <p className="eyebrow rise">{profile.role}</p>
            <h1
              id="hero-title"
              className="rise rise-1 mt-6 font-serif text-[50px] leading-[0.95] tracking-[-0.012em] sm:text-[72px] lg:text-[84px] xl:text-[98px]"
            >
              {profile.heroLine.lead}{" "}
              <em className="shimmer-text italic">{profile.heroLine.accent}</em>
            </h1>
            <p className="rise rise-2 mt-6 max-w-[34em] text-[17px] leading-[1.65] text-muted sm:text-[19px]">
              <span className="text-ink">{profile.heroOpening}</span> {profile.heroSupport}
            </p>

            <div className="rise rise-3 mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
              <HireMeButton variant="hero" className="w-full sm:w-auto" />
              <Link href="#work" className="btn-quiet w-fit">
                View my work
                <IconArrowDown className="h-4 w-4 text-accent" />
              </Link>
            </div>

            <p className="rise rise-3 mt-7 flex items-start gap-3 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-muted sm:items-center">
              <span
                aria-hidden="true"
                className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_0_4px_rgba(140,123,255,0.18)] sm:mt-0"
              />
              <span>Open to full-time · freelance · remote · on-site · relocation</span>
            </p>

            <dl className="rise rise-4 mt-9 grid grid-cols-3 border-y border-line">
              {profile.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`py-4 pr-3 ${index > 0 ? "border-l border-line pl-4 sm:pl-5" : ""}`}
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-serif text-[28px] leading-none text-ink sm:text-[34px]">
                      {stat.value.replace("%", "")}
                      {stat.value.includes("%") ? <span className="text-accent">%</span> : null}
                    </span>
                    <span className="mt-2 block font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.1em] text-faint">
                      {stat.label} · {stat.detail}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <Image
              src="/berserk_brand.png"
              alt=""
              aria-hidden="true"
              width={220}
              height={620}
              className="pointer-events-none absolute -top-14 right-0 hidden w-[210px] select-none opacity-[0.14] mix-blend-screen [filter:grayscale(1)_sepia(1)_hue-rotate(222deg)_saturate(2.6)_brightness(1.1)] md:block lg:-right-4 lg:w-[240px]"
            />
            <figure className="relative w-full max-w-[420px]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 right-2 select-none font-serif text-[150px] leading-none text-transparent [-webkit-text-stroke:1px_rgba(241,239,255,0.10)] sm:text-[200px]"
              >
                01
              </span>
              <div className="edge-gradient relative border border-line bg-surface/60 p-3 sm:p-3.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-px -top-px h-6 w-6 border-l border-t border-accent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -right-px h-6 w-6 border-b border-r border-accent"
                />
                <div className="relative aspect-[4/5] overflow-hidden bg-raised">
                  <Image
                    src="/images/portrait-hero.webp"
                    alt="Hassan Ahmed Hassan in a black suit, standing in front of a staircase"
                    width={960}
                    height={1280}
                    priority
                    sizes="(min-width: 640px) 420px, 88vw"
                    className="h-full w-full object-cover object-[50%_22%] saturate-[0.86] contrast-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,6,13,0.05)_0%,rgba(7,6,13,0)_40%,rgba(7,6,13,0.66)_100%)]"
                  />
                  <figcaption className="absolute inset-x-5 bottom-5 z-10 flex items-end justify-between gap-3">
                    <span className="font-serif text-[20px] leading-tight text-ink [text-shadow:0_2px_18px_rgba(0,0,0,0.65)] sm:text-[22px]">
                      {profile.name}
                      <small className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                        Egypt · Remote-friendly
                      </small>
                    </span>
                    <span className="hidden shrink-0 border border-ink/35 bg-bg/55 px-2 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-ink backdrop-blur-sm sm:inline-block">
                      Sepolia · Verified
                    </span>
                  </figcaption>
                </div>
              </div>
              <div className="mt-3.5 flex justify-between gap-4 font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
                <span>
                  Fig. 01 — <span className="text-muted">the engineer</span>
                </span>
                <span>Solidity / Foundry / Go</span>
              </div>
            </figure>
          </div>
        </div>
      </div>

      <div className="relative border-t border-line">
        <div className="mx-auto flex max-w-shell flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-faint sm:px-8 lg:px-14">
          <span className="text-accent">Featured</span>
          {featuredNames.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
