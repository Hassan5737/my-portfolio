import Link from "next/link";
import { featuredCaseStudies } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrowserFrame } from "@/components/ui/Frames";
import { IconArrowRight, IconArrowUpRight } from "@/components/ui/icons";

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-24 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8 lg:px-14">
        <SectionHeading
          id="work-title"
          label="01 — Selected work"
          title={
            <>
              Contracts built to be <em className="italic text-accent">inspected.</em>
            </>
          }
          intro="Four blockchain builds, each with a live demo on Ethereum Sepolia, verified source and a case study covering the decisions, the tests and the limits — not just the happy path."
        />

        <div className="mt-10 lg:mt-12">
          {featuredCaseStudies.map((study) => (
            <article
              key={study.slug}
              data-reveal
              className="grid gap-6 border-t border-line py-9 first:border-t-0 first:pt-0 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14 lg:py-12 lg:first:pt-0"
            >
              <div className="flex min-w-0 flex-col items-start">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.16em]">
                  <span className="text-accent">{study.index}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-line" />
                  <span className="text-faint">{study.eyebrow}</span>
                </p>

                <h3 className="mt-4 font-serif text-[38px] leading-[0.98] tracking-[-0.01em] sm:text-[46px] lg:text-[50px]">
                  <Link href={`/projects/${study.slug}`} className="transition-colors hover:text-accent">
                    {study.name}
                  </Link>
                </h3>
                <p className="mt-3 max-w-[26em] font-serif text-[20px] italic leading-[1.3] text-ink/90 sm:text-[22px]">
                  {study.tagline}
                </p>
                <p className="mt-3 max-w-[35em] text-[14.5px] leading-[1.7] text-muted">
                  {study.summary}
                </p>

                <dl className="mt-5 grid w-full grid-cols-3 border-y border-line">
                  {study.cardMetrics.map((metric, index) => (
                    <div
                      key={metric.label}
                      className={`py-3 pr-3 ${index > 0 ? "border-l border-line pl-4" : ""}`}
                    >
                      <dt className="sr-only">{metric.label}</dt>
                      <dd>
                        <span className="block font-serif text-[23px] leading-none text-ink sm:text-[27px]">
                          {metric.value}
                        </span>
                        <span className="mt-2 block font-mono text-[9px] uppercase leading-[1.5] tracking-[0.1em] text-faint">
                          {metric.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-faint">
                  {study.stack.slice(0, 6).join(" · ")}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3.5">
                  <Link
                    href={`/projects/${study.slug}`}
                    className="btn-accent min-h-[48px] px-5 text-[11.5px] tracking-[0.16em]"
                  >
                    Read case study
                    <IconArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={study.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline min-h-[48px] px-4 text-[11px]"
                  >
                    Live demo
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={study.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] text-muted transition hover:text-accent"
                  >
                    Source code
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <Link
                href={`/projects/${study.slug}`}
                className="group block min-w-0 self-start"
              >
                <figure>
                  <BrowserFrame
                    src={study.portfolio.home}
                    alt={study.portfolio.homeAlt}
                    url={study.live ?? study.source}
                    sizes="(min-width: 1024px) 620px, 94vw"
                    className="transition duration-500 group-hover:border-accent/40 group-hover:shadow-[0_0_0_1px_rgba(140,123,255,0.22),0_34px_90px_-36px_rgba(140,123,255,0.6)]"
                    imageClassName="transition duration-700 ease-out group-hover:scale-[1.015]"
                  />
                  <figcaption className="mt-2.5 flex items-start justify-between gap-6 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.13em] text-faint">
                    <span>
                      Fig. {study.index} — <span className="text-muted">{study.portfolio.caption}</span>
                    </span>
                    <span className="hidden shrink-0 text-accent opacity-0 transition group-hover:opacity-100 lg:inline">
                      Open case study ↗
                    </span>
                  </figcaption>
                </figure>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
