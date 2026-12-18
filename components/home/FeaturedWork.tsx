import Link from "next/link";
import { featuredCaseStudies, frontendCaseStudy } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrowserFrame } from "@/components/ui/Frames";
import { IconArrowRight, IconArrowUpRight } from "@/components/ui/icons";

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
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

        <div className="mt-12 lg:mt-16">
          {featuredCaseStudies.map((study) => (
            <article
              key={study.slug}
              data-reveal
              className="grid gap-8 border-t border-line py-12 first:border-t-0 first:pt-0 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14 lg:py-16 lg:first:pt-0"
            >
              <div className="flex min-w-0 flex-col items-start">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.16em]">
                  <span className="text-accent">{study.index}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-line" />
                  <span className="text-faint">{study.eyebrow}</span>
                </p>

                <h3 className="mt-5 font-serif text-[42px] leading-[0.98] tracking-[-0.01em] sm:text-[50px] lg:text-[54px]">
                  <Link href={`/projects/${study.slug}`} className="transition-colors hover:text-accent">
                    {study.name}
                  </Link>
                </h3>
                <p className="mt-4 max-w-[26em] font-serif text-[22px] italic leading-[1.3] text-ink/90">
                  {study.tagline}
                </p>
                <p className="mt-4 max-w-[35em] text-[15px] leading-[1.75] text-muted">
                  {study.summary}
                </p>

                <dl className="mt-7 grid w-full grid-cols-3 border-y border-line">
                  {study.cardMetrics.map((metric, index) => (
                    <div
                      key={metric.label}
                      className={`py-4 pr-3 ${index > 0 ? "border-l border-line pl-4" : ""}`}
                    >
                      <dt className="sr-only">{metric.label}</dt>
                      <dd>
                        <span className="block font-serif text-[25px] leading-none text-ink sm:text-[28px]">
                          {metric.value}
                        </span>
                        <span className="mt-2 block font-mono text-[9px] uppercase leading-[1.5] tracking-[0.1em] text-faint">
                          {metric.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-faint">
                  {study.stack.slice(0, 6).join(" · ")}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3.5">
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
                  <figcaption className="mt-3.5 flex items-start justify-between gap-6 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.13em] text-faint">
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

        {frontendCaseStudy ? (
          <div data-reveal className="mt-2 border-t border-line pt-12 lg:pt-14">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent">
                  Also shipped — Frontend work
                </p>
                <h3 className="mt-3 font-serif text-[32px] leading-none sm:text-[38px]">
                  Off-chain, on the web.
                </h3>
              </div>
              <p className="max-w-[32em] text-[14.5px] leading-relaxed text-muted">
                A static React product outside the blockchain stack, shown below the contracts as
                supporting frontend work.
              </p>
            </div>

            <article className="mt-9 grid gap-8 border-t border-line pt-9 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14">
              <div className="flex min-w-0 flex-col items-start">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-faint">
                  Frontend case study · {frontendCaseStudy.eyebrow}
                </p>
                <h4 className="mt-4 font-serif text-[36px] leading-none sm:text-[42px]">
                  <Link
                    href={`/projects/${frontendCaseStudy.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {frontendCaseStudy.name}
                  </Link>
                </h4>
                <p className="mt-3 max-w-[26em] font-serif text-[20px] italic leading-snug text-ink/90">
                  {frontendCaseStudy.tagline}
                </p>
                <p className="mt-4 max-w-[35em] text-[15px] leading-[1.75] text-muted">
                  {frontendCaseStudy.summary}
                </p>
                <p className="mt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-faint">
                  {frontendCaseStudy.stack.join(" · ")}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3.5">
                  <Link
                    href={`/projects/${frontendCaseStudy.slug}`}
                    className="btn-accent min-h-[48px] px-5 text-[11.5px] tracking-[0.16em]"
                  >
                    Read case study
                    <IconArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={frontendCaseStudy.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline min-h-[48px] px-4 text-[11px]"
                  >
                    Live demo
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={frontendCaseStudy.source}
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
                href={`/projects/${frontendCaseStudy.slug}`}
                className="group block min-w-0 self-start"
              >
                <figure>
                  <BrowserFrame
                    src={frontendCaseStudy.portfolio.home}
                    alt={frontendCaseStudy.portfolio.homeAlt}
                    url={frontendCaseStudy.live ?? frontendCaseStudy.source}
                    sizes="(min-width: 1024px) 620px, 94vw"
                    className="transition duration-500 group-hover:border-accent/40 group-hover:shadow-[0_0_0_1px_rgba(140,123,255,0.22),0_34px_90px_-36px_rgba(140,123,255,0.6)]"
                    imageClassName="transition duration-700 ease-out group-hover:scale-[1.015]"
                  />
                  <figcaption className="mt-3.5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.13em] text-faint">
                    Fig. F — <span className="text-muted">{frontendCaseStudy.portfolio.caption}</span>
                  </figcaption>
                </figure>
              </Link>
            </article>
          </div>
        ) : null}
      </div>
    </section>
  );
}
