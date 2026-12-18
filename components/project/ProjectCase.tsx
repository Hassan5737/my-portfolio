import type { ReactNode } from "react";
import Link from "next/link";
import { getCaseStudyNeighbours, type CaseStudy } from "@/data/projects";
import { BrowserFrame, PhoneFrame } from "@/components/ui/Frames";
import { HireMeButton } from "@/components/site/HireMe";
import { IconArrowRight, IconArrowUpRight, IconCheck } from "@/components/ui/icons";

function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 text-[13px] text-muted transition hover:text-accent ${className}`}
    >
      {children}
      <IconArrowUpRight className="h-3.5 w-3.5 shrink-0" />
    </a>
  );
}

function CaseSection({
  id,
  label,
  title,
  children,
  wide = false,
}: {
  id: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <section id={id} aria-label={label} data-reveal className="scroll-mt-28">
      <div className={wide ? "" : "grid gap-6 lg:grid-cols-[0.32fr_0.68fr] lg:gap-14"}>
        <header>
          <p className="label">{label}</p>
          <h2 className="display mt-3 max-w-[16em] text-[26px] leading-[1.1] sm:text-[30px]">
            {title}
          </h2>
        </header>
        <div className={wide ? "mt-8 min-w-0" : "min-w-0"}>{children}</div>
      </div>
    </section>
  );
}

function SubLabel({ children }: { children: ReactNode }) {
  return <h3 className="text-[15px] font-medium text-ink">{children}</h3>;
}

export function ProjectCase({ study }: { study: CaseStudy }) {
  const { previous, next } = getCaseStudyNeighbours(study.slug);
  const galleryDesktop = study.screenshots.filter(
    (shot) => shot.device === "desktop" && shot.src !== study.portfolio.home,
  );
  const mobileShots = study.screenshots.filter((shot) => shot.device === "mobile");
  const totalDesktop = study.screenshots.filter((shot) => shot.device === "desktop").length;

  return (
    <article className="pt-6 sm:pt-8">
      <header className="shell pb-12 sm:pb-16">
        <nav aria-label="Breadcrumb" className="font-mono text-[11px] text-faint">
          <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <li>
              <Link href="/" className="transition hover:text-accent">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#work" className="transition hover:text-accent">
                Work
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-muted" aria-current="page">
              {study.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-14">
          <div className="min-w-0">
            <p className="label">{study.eyebrow}</p>
            <h1
              id="case-title"
              className="display mt-4 text-[42px] leading-[1.0] sm:text-[56px] lg:text-[62px]"
            >
              {study.name}
            </h1>
            <p className="mt-4 max-w-[24em] font-serif text-[22px] italic leading-[1.3] text-ink sm:text-[25px]">
              {study.tagline}
            </p>
            <p className="mt-4 max-w-[40em] text-[15.5px] leading-[1.78] text-muted">{study.summary}</p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
              {study.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="sr-only">{metric.label}</dt>
                  <dd>
                    <span className="block font-display text-[24px] font-medium leading-none tracking-[-0.02em] text-ink">
                      {metric.value}
                    </span>
                    <span className="mt-2 block text-[12px] leading-snug text-muted">{metric.label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {study.live ? (
                <a
                  href={study.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-11 px-4 text-[13.5px]"
                >
                  Live demo
                  <IconArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
              <a
                href={study.source}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass h-11 px-4 text-[13.5px]"
              >
                Source code
                <IconArrowUpRight className="h-4 w-4" />
              </a>
              {study.verified ? (
                <a
                  href={study.verified.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass h-11 px-4 text-[13.5px]"
                >
                  <IconCheck className="h-4 w-4 text-accent" />
                  Verified contract
                </a>
              ) : null}
            </div>

            {study.address ? (
              <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[11px]">
                <span className="text-accent">Sepolia</span>
                <span className="break-all text-faint">{study.address}</span>
              </p>
            ) : null}
          </div>

          <figure className="min-w-0">
            <BrowserFrame
              src={study.portfolio.home}
              alt={study.portfolio.homeAlt}
              url={study.live ?? study.source}
              priority
              sizes="(min-width: 1024px) 520px, 94vw"
            />
            <figcaption className="mt-3 font-mono text-[11px] leading-relaxed text-faint">
              {study.portfolio.caption}
            </figcaption>
          </figure>
        </div>
      </header>

      <div data-reveal className="border-y border-line-soft">
        <div className="shell grid gap-7 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="label">Role</p>
            <p className="mt-2.5 max-w-[46em] text-[14.5px] leading-[1.75] text-ink">{study.role}</p>
          </div>
          <div>
            <p className="label">Stack</p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {study.stack.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="shell space-y-16 py-14 sm:space-y-20 sm:py-16">
        <CaseSection id="problem" label="Problem & approach" title={<>What it had to solve, and how it does.</>}>
          <div>
            <SubLabel>The problem</SubLabel>
            <div className="mt-3 space-y-3.5">
              {study.problem.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="max-w-[44em] text-[15px] leading-[1.8] text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <SubLabel>
              <span className="mt-9 block">The approach</span>
            </SubLabel>
            <div className="mt-3 space-y-3.5">
              {study.solution.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="max-w-[44em] text-[15px] leading-[1.8] text-ink">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </CaseSection>

        <CaseSection
          id="screenshots"
          label="Screenshots"
          title={
            <>
              The product, <span className="serif-accent">on screen.</span>
            </>
          }
          wide
        >
          <div className={`grid gap-x-6 gap-y-9 ${galleryDesktop.length > 1 ? "lg:grid-cols-2" : ""}`}>
            {galleryDesktop.map((shot) => (
              <figure key={shot.src} className={`min-w-0 ${galleryDesktop.length === 1 ? "max-w-[860px]" : ""}`}>
                <BrowserFrame
                  src={shot.src}
                  alt={shot.alt}
                  url={study.live ?? study.source}
                  sizes={
                    galleryDesktop.length > 1
                      ? "(min-width: 1024px) 520px, 94vw"
                      : "(min-width: 1024px) 860px, 94vw"
                  }
                />
                <figcaption className="mt-3 font-mono text-[11px] leading-relaxed text-faint">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {mobileShots.length > 0 ? (
            <div className="mt-14 grid items-center gap-9 lg:grid-cols-[0.32fr_0.68fr] lg:gap-14">
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
                {mobileShots.map((shot) => (
                  <figure key={shot.src}>
                    <PhoneFrame src={shot.src} alt={shot.alt} />
                    <figcaption className="mt-3 text-center font-mono text-[11px] text-faint">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div>
                <p className="label">Mobile &amp; capture notes</p>
                <h3 className="display mt-3 max-w-[16em] text-[24px] leading-[1.12] sm:text-[28px]">
                  Every frame is a real screenshot.
                </h3>
                <p className="mt-4 max-w-[36em] text-[14.5px] leading-[1.8] text-muted">
                  Desktop captures are taken at 1440&times;900. Phone captures are taken at
                  390&times;844 at 2&times; pixel density. States are read-only, exactly as a
                  visitor without a wallet sees them &mdash; no interface was staged and no
                  on-chain value was invented. Images are only resized and compressed.
                </p>
                <p className="mt-3 max-w-[36em] text-[13.5px] leading-[1.75] text-faint">
                  Wallet-connected states are not shown here yet; they will be added from real
                  transactions only.
                </p>
              </div>
            </div>
          ) : null}
        </CaseSection>

        <CaseSection
          id="architecture"
          label="Architecture"
          title={
            <>
              How the pieces <span className="serif-accent">connect.</span>
            </>
          }
          wide
        >
          <ol className="grid gap-3 lg:grid-cols-3 lg:gap-4">
            {study.architecture.layers.map((layer) => (
              <li key={layer.label} className="rounded-[16px] border border-line bg-surface p-5">
                <p className="font-mono text-[11px] text-faint">{layer.label}</p>
                <ul className="mt-3.5 space-y-2">
                  {layer.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[13.5px] leading-[1.6] text-muted">
                      <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span className="break-words">{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-[52em] border-l border-accent pl-4 text-[14px] leading-[1.78] text-muted">
            {study.architecture.note}
          </p>
        </CaseSection>

        <CaseSection id="decisions" label="Decisions & trade-offs" title={<>The choices behind the code.</>}>
          <ol>
            {study.decisions.map((decision) => (
              <li key={decision.title} className="border-t border-line-soft py-5 last:border-b">
                <h3 className="text-[15px] font-medium leading-snug text-ink">{decision.title}</h3>
                <p className="mt-2 max-w-[44em] text-[14.5px] leading-[1.8] text-muted">{decision.body}</p>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection id="security" label="Security & tests" title={<>What the code guards against.</>}>
          <div>
            <SubLabel>Security decisions</SubLabel>
            <ul className="mt-3">
              {study.security.map((item) => (
                <li
                  key={item.slice(0, 44)}
                  className="flex gap-3 border-t border-line-soft py-3 text-[14.5px] leading-[1.75] text-ink last:border-b"
                >
                  <IconCheck className="mt-[4px] h-3.5 w-3.5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <SubLabel>
              <span className="mt-9 block">Test results</span>
            </SubLabel>
            <ul className="mt-3">
              {study.tests.map((test) => (
                <li
                  key={test.name}
                  className="grid gap-1.5 border-t border-line-soft py-4 last:border-b sm:grid-cols-[0.34fr_0.66fr] sm:gap-6"
                >
                  <div>
                    <p className="font-mono text-[11px] text-faint">{test.name}</p>
                    <p className="mt-1.5 font-display text-[18px] font-medium leading-tight text-ink">
                      {test.result}
                    </p>
                  </div>
                  <p className="max-w-[40em] text-[13.5px] leading-[1.75] text-muted sm:pt-0.5">
                    {test.detail}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-5 flex gap-3 rounded-[14px] border border-line bg-surface p-4 text-[13.5px] leading-[1.75] text-ink">
              <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{study.testNote}</span>
            </p>

            {study.address ? (
              <div className="mt-6 rounded-[16px] border border-line bg-surface p-5">
                <p className="label">Deployed contract · Sepolia</p>
                <p className="mt-2.5 break-all font-mono text-[12px] leading-relaxed text-ink">
                  {study.address}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-2">
                  {study.verified ? (
                    <ExternalLink href={study.verified.href}>{study.verified.label}</ExternalLink>
                  ) : null}
                  {study.sourcify ? (
                    <ExternalLink href={study.sourcify.href}>{study.sourcify.label}</ExternalLink>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </CaseSection>

        <CaseSection id="limits" label="Limits & next steps" title={<>What it does not do yet.</>}>
          <div className="grid gap-9 sm:grid-cols-2 sm:gap-8">
            <div>
              <SubLabel>Known limitations</SubLabel>
              <ul className="mt-3">
                {study.limitations.map((item) => (
                  <li
                    key={item.slice(0, 44)}
                    className="flex gap-3 border-t border-line-soft py-3 text-[14px] leading-[1.75] text-muted last:border-b"
                  >
                    <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SubLabel>Next steps</SubLabel>
              <ol className="mt-3">
                {study.nextSteps.map((item, index) => (
                  <li
                    key={item.slice(0, 44)}
                    className="flex gap-3 border-t border-line-soft py-3 text-[14px] leading-[1.75] text-muted last:border-b"
                  >
                    <span className="shrink-0 font-mono text-[11px] leading-[1.9] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </CaseSection>

        <CaseSection
          id="code"
          label="Code excerpt"
          title={
            <>
              One piece worth <span className="serif-accent">reading.</span>
            </>
          }
          wide
        >
          <figure className="code-panel overflow-hidden rounded-[18px]">
            <figcaption className="flex flex-col gap-2 border-b px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6" style={{ borderColor: "var(--code-line)" }}>
              <span className="font-mono text-[11.5px] text-accent">{study.excerpt.file}</span>
              <span className="max-w-[42em] text-[12.5px] leading-[1.65] opacity-70 sm:text-right">
                {study.excerpt.note}
              </span>
            </figcaption>
            <div
              role="region"
              aria-label={`Code excerpt from ${study.excerpt.file}`}
              tabIndex={0}
              className="overflow-x-auto p-5 sm:p-6"
            >
              <pre className="font-mono text-[12px] leading-[1.85] sm:text-[12.5px]">
                <code>{study.excerpt.code}</code>
              </pre>
            </div>
          </figure>
        </CaseSection>

        <section
          aria-label="Project links"
          data-reveal
          className="grid gap-6 rounded-[22px] border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12"
        >
          <div>
            <p className="label">See it running</p>
            <p className="mt-3 max-w-[38em] text-[15px] leading-[1.75] text-muted">
              Open the live demo on Sepolia, read the source on GitHub, or check the verified
              contract yourself. Every link goes to the real deployment.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {study.live ? (
              <a
                href={study.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary h-11 px-4 text-[13.5px]"
              >
                Live demo
                <IconArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}
            <a
              href={study.source}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass h-11 px-4 text-[13.5px]"
            >
              Source code
              <IconArrowUpRight className="h-4 w-4" />
            </a>
            {study.verified ? (
              <a
                href={study.verified.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass h-11 px-4 text-[13.5px]"
              >
                Verified contract
                <IconCheck className="h-4 w-4 text-accent" />
              </a>
            ) : null}
          </div>
        </section>
      </div>

      <nav aria-label="More case studies" className="border-t border-line-soft">
        <div className="shell py-10">
          <div className="grid gap-3 sm:grid-cols-2">
            {previous ? (
              <Link
                href={`/projects/${previous.slug}`}
                className="group rounded-[16px] border border-line bg-surface p-5 transition hover:border-accent"
              >
                <span className="font-mono text-[11px] text-faint">← Previous</span>
                <span className="mt-2 block font-display text-[21px] font-medium text-ink transition group-hover:text-accent">
                  {previous.name}
                </span>
                <span className="mt-1 block text-[13px] text-muted">{previous.eyebrow}</span>
              </Link>
            ) : (
              <Link
                href="/#work"
                className="group rounded-[16px] border border-line bg-surface p-5 transition hover:border-accent"
              >
                <span className="font-mono text-[11px] text-faint">← Back to</span>
                <span className="mt-2 block font-display text-[21px] font-medium text-ink transition group-hover:text-accent">
                  All work
                </span>
                <span className="mt-1 block text-[13px] text-muted">
                  Featured contracts and the wider ledger.
                </span>
              </Link>
            )}

            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="group rounded-[16px] border border-line bg-surface p-5 text-left transition hover:border-accent sm:text-right"
              >
                <span className="font-mono text-[11px] text-faint">Next →</span>
                <span className="mt-2 block font-display text-[21px] font-medium text-ink transition group-hover:text-accent">
                  {next.name}
                </span>
                <span className="mt-1 block text-[13px] text-muted">{next.eyebrow}</span>
              </Link>
            ) : (
              <Link
                href="/#contact"
                className="group rounded-[16px] border border-line bg-surface p-5 text-left transition hover:border-accent sm:text-right"
              >
                <span className="font-mono text-[11px] text-faint">Next →</span>
                <span className="mt-2 block font-display text-[21px] font-medium text-ink transition group-hover:text-accent">
                  Get in touch
                </span>
                <span className="mt-1 block text-[13px] text-muted">
                  Open to full-time, freelance and remote work.
                </span>
              </Link>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/#work" className="inline-flex items-center gap-2 text-[14px] text-muted transition hover:text-accent">
              All case studies
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <HireMeButton variant="inline" />
          </div>
        </div>
      </nav>
    </article>
  );
}
