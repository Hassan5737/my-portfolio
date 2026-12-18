import Link from "next/link";
import { featuredCaseStudies } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrowserFrame } from "@/components/ui/Frames";
import { IconArrowRight, IconArrowUpRight } from "@/components/ui/icons";

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-28 py-14 sm:py-16 lg:py-20">
      <div className="shell">
        <SectionHeading
          id="work-title"
          label="Selected work"
          title={
            <>
              Contracts built to be <span className="serif-accent">inspected.</span>
            </>
          }
          intro="Four blockchain builds, each with a live demo on Ethereum Sepolia, verified source and a case study covering the decisions, the tests and the limits — not just the happy path."
        />

        <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2">
          {featuredCaseStudies.map((study, index) => (
            <article
              key={study.slug}
              data-reveal
              data-reveal-delay={index % 2 === 0 ? undefined : "1"}
              className="group min-w-0"
            >
              <Link
                href={`/projects/${study.slug}`}
                className="block rounded-[22px] border border-line bg-surface p-2.5 transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:shadow-[var(--shadow-card)]"
                aria-label={`${study.name} case study`}
              >
                <BrowserFrame
                  src={study.portfolio.home}
                  alt={study.portfolio.homeAlt}
                  url={study.live ?? study.source}
                  sizes="(min-width: 640px) 520px, 92vw"
                  className="border-line-soft"
                  imageClassName="transition duration-700 ease-out group-hover:scale-[1.025]"
                />
              </Link>

              <div className="mt-5 px-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="display text-[23px] leading-tight">
                    <Link href={`/projects/${study.slug}`} className="transition hover:text-accent">
                      {study.name}
                    </Link>
                  </h3>
                  <span className="font-mono text-[11px] text-faint">{study.eyebrow}</span>
                </div>

                <p className="mt-2 max-w-[34em] text-[15px] leading-[1.7] text-muted">
                  {study.tagline}
                </p>

                <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {study.cardMetrics.map((metric) => (
                    <div key={metric.label} className="flex items-baseline gap-1.5">
                      <dt className="sr-only">{metric.label}</dt>
                      <dd className="flex items-baseline gap-1.5">
                        <span className="font-display text-[15px] font-medium text-ink">
                          {metric.value}
                        </span>
                        <span className="text-[12.5px] text-faint">{metric.label}</span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 font-mono text-[11px] leading-relaxed text-faint">
                  {study.stack.slice(0, 5).join(" · ")}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                  <Link
                    href={`/projects/${study.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink transition hover:text-accent"
                  >
                    Read the case study
                    <IconArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={study.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13.5px] text-muted transition hover:text-accent"
                  >
                    Live demo
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={study.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13.5px] text-muted transition hover:text-accent"
                  >
                    Source
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
