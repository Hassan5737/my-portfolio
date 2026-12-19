import Link from "next/link";
import { featuredCaseStudies } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrowserFrame } from "@/components/ui/Frames";
import { IconArrowRight, IconArrowUpRight } from "@/components/ui/icons";

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-24">
      <div className="shell">
        <SectionHeading
          id="work-title"
          title="Work"
        />

        <div className="mt-6 space-y-10">
          {featuredCaseStudies.map((study, index) => (
            <article
              key={study.slug}
              className="group min-w-0"
            >
              <Link
                href={`/projects/${study.slug}`}
                className="block overflow-hidden rounded-[16px] transition duration-300 hover:-translate-y-0.5"
                aria-label={`${study.name} case study`}
              >
                <BrowserFrame
                  src={study.portfolio.home}
                  alt={study.portfolio.homeAlt}
                  url={study.live ?? study.source}
                  sizes="(min-width: 640px) 624px, 92vw"
                  className="border-line-soft"
                  imageClassName="transition duration-700 ease-out group-hover:scale-[1.025]"
                />
              </Link>

              <div className="mt-3">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[16px] font-medium leading-[24px] text-ink">
                    <Link href={`/projects/${study.slug}`} className="transition hover:text-accent">
                      {study.name}
                    </Link>
                  </h3>
                  <span className="font-mono text-[11px] text-faint">{study.eyebrow}</span>
                </div>

                <p className="mt-1 text-[14px] leading-[20px] text-muted">
                  {study.tagline}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <Link
                    href={`/projects/${study.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 py-1 text-[14px] font-medium text-ink transition hover:text-accent"
                  >
                    Read the case study
                    <IconArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={study.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 py-1 text-[13.5px] text-muted transition hover:text-accent"
                  >
                    Live demo
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={study.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 py-1 text-[13.5px] text-muted transition hover:text-accent"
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
