import Link from "next/link";
import { getCaseStudyNeighbours, type CaseStudy } from "@/data/projects";
import { ContractWalkthrough } from "@/components/project/ContractWalkthrough";
import { IconArrowRight, IconArrowUpRight, IconCheck } from "@/components/ui/icons";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-[40px] items-center gap-1.5 py-1 text-[13.5px] text-muted transition hover:text-accent"
    >
      {children}
      <IconArrowUpRight className="h-3.5 w-3.5 shrink-0" />
    </a>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-label={title} className="scroll-mt-24">
      <h2 className="display text-[24px] font-semibold leading-[32px] sm:text-[20px] sm:leading-[30px]">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function ProjectCase({ study }: { study: CaseStudy }) {
  const { previous, next } = getCaseStudyNeighbours(study.slug);

  return (
    <article className="space-y-8 pb-10 pt-6">
      <header className="shell">
        <Link href="/#work" className="text-[13px] text-muted transition hover:text-accent">
          Work
        </Link>
        <h1 className="display mt-3 text-[28px] font-semibold leading-[34px] sm:text-[32px] sm:leading-[38px]">
          {study.name}
        </h1>
        <p className="mt-1 font-mono text-[11px] text-faint">{study.eyebrow}</p>
        <p className="mt-3 max-w-[38em] text-[16px] leading-[24px] text-muted">{study.tagline}</p>

        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
          {study.live ? <ExternalLink href={study.live}>Live demo</ExternalLink> : null}
          <ExternalLink href={study.source}>Source</ExternalLink>
          {study.verified ? <ExternalLink href={study.verified.href}>{study.verified.label}</ExternalLink> : null}
          {study.sourcify ? <ExternalLink href={study.sourcify.href}>{study.sourcify.label}</ExternalLink> : null}
        </div>
      </header>

      <div className="shell">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={study.portfolio.home}
          alt={study.portfolio.homeAlt}
          width={study.portfolio.homeWidth}
          height={study.portfolio.homeHeight}
          className="w-full rounded-[12px]"
        />
        <p className="mt-2 text-[12.5px] leading-[18px] text-faint">{study.portfolio.caption}</p>
      </div>

      <div className="shell">
        <ContractWalkthrough study={study} />
      </div>

      <div className="shell space-y-8">
        <Section id="problem" title="The problem">
          <div className="space-y-3">
            {study.problem.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="max-w-[40em] text-[16px] leading-[24px] text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </Section>

        <Section id="built" title="What I built">
          <div className="space-y-3">
            {study.solution.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="max-w-[40em] text-[16px] leading-[24px] text-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-4 max-w-[40em] text-[14px] leading-[20px] text-ink">{study.role}</p>
          <p className="mt-1 font-mono text-[11px] leading-relaxed text-faint">{study.stack.join(" · ")}</p>
        </Section>

        <Section id="decisions" title="The decisions">
          <ul className="space-y-4">
            {study.decisions.map((decision) => (
              <li key={decision.title}>
                <h3 className="text-[15px] font-medium leading-[22px] text-ink">{decision.title}</h3>
                <p className="mt-1 max-w-[40em] text-[14px] leading-[21px] text-muted">{decision.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="proof" title="The proof">
          <ul className="space-y-2">
            {study.tests.map((test) => (
              <li key={test.name} className="grid gap-1 sm:grid-cols-[0.62fr_0.38fr] sm:gap-6">
                <span className="flex items-start gap-2 text-[14px] leading-[21px] text-ink">
                  <IconCheck className="mt-[3px] h-3.5 w-3.5 shrink-0 text-accent" />
                  {test.name}
                </span>
                <span className="text-[14px] leading-[21px] text-muted">{test.result}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 max-w-[40em] text-[13px] leading-[20px] text-faint">{study.testNote}</p>
          <ul className="mt-4 space-y-1.5">
            {study.security.map((line) => (
              <li key={line.slice(0, 32)} className="max-w-[40em] text-[14px] leading-[21px] text-muted">
                {line}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="limits" title="What it does not do">
          <ul className="space-y-1.5">
            {study.limitations.map((line) => (
              <li key={line.slice(0, 32)} className="max-w-[40em] text-[14px] leading-[21px] text-muted">
                {line}
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <nav className="shell flex items-center justify-between gap-4 pt-2" aria-label="More case studies">
        {previous ? (
          <Link href={`/projects/${previous.slug}`} className="text-[14px] text-muted transition hover:text-accent">
            {previous.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink transition hover:text-accent"
          >
            {next.name}
            <IconArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
