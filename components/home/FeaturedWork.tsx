import Image from "next/image";
import Link from "next/link";
import { featuredCaseStudies } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconArrowRight, IconArrowUpRight } from "@/components/ui/icons";

/** The four builds, fanned like a loose stack of cards rather than a gallery. */
const tilts = [-7, -2.5, 2.5, 7];

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-24">
      <div className="shell">
        <SectionHeading id="work-title" title="Work" />

        <div className="mt-6 flex justify-center">
          {featuredCaseStudies.map((study, index) => (
            <Link
              key={study.slug}
              href={`/projects/${study.slug}`}
              aria-label={`${study.name} case study`}
              className="stack-card"
              style={{ transform: `rotate(${tilts[index % tilts.length]}deg)`, zIndex: index + 1 }}
            >
              <Image
                src={study.portfolio.home}
                alt={study.portfolio.homeAlt}
                width={420}
                height={262}
                sizes="180px"
                className="h-full w-full object-cover"
              />
            </Link>
          ))}
        </div>

        <div className="mt-8 space-y-6">
          {featuredCaseStudies.map((study) => (
            <article key={study.slug} className="group min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[16px] font-medium leading-[24px] text-ink">
                  <Link href={`/projects/${study.slug}`} className="transition hover:text-accent">
                    {study.name}
                  </Link>
                </h3>
                <span className="font-mono text-[11px] text-faint">{study.eyebrow}</span>
              </div>

              <p className="mt-1 max-w-[52em] text-[14px] leading-[20px] text-muted">{study.tagline}</p>

              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
