import type { ReactNode } from "react";
import Link from "next/link";
import {
  getCaseStudyNeighbours,
  type CaseStudy,
} from "@/data/projects";
import { BrowserFrame, PhoneFrame } from "@/components/ui/Frames";
import { HireMeButton } from "@/components/site/HireMe";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
} from "@/components/ui/icons";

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
      className={`inline-flex items-center gap-1.5 text-[13px] text-ink underline decoration-line underline-offset-4 transition hover:text-accent hover:decoration-accent/60 ${className}`}
    >
      {children}
      <IconArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint" />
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
    <section
      id={id}
      aria-label={label}
      data-reveal
      className="scroll-mt-28 border-t border-line pt-10 lg:pt-12"
    >
      {wide ? (
        <>
          <header className="grid gap-6 lg:grid-cols-[0.34fr_0.66fr] lg:items-end lg:gap-14">
            <div>
              <p className="eyebrow">{label}</p>
              <h2 className="mt-4 max-w-[14em] font-serif text-[34px] leading-[1.06] tracking-[-0.01em] sm:text-[42px]">
                {title}
              </h2>
            </div>
          </header>
          <div className="mt-9 min-w-0 lg:mt-11">{children}</div>
        </>
      ) : (
        <div className="grid gap-7 lg:grid-cols-[0.34fr_0.66fr] lg:gap-14">
          <header>
            <p className="eyebrow">{label}</p>
            <h2 className="mt-4 max-w-[12em] font-serif text-[34px] leading-[1.06] tracking-[-0.01em] sm:text-[40px]">
              {title}
            </h2>
          </header>
          <div className="min-w-0">{children}</div>
        </div>
      )}
    </section>
  );
}

function ArrowDown() {
  return (
    <span
      aria-hidden="true"
      className="flex h-9 items-center justify-center text-accent lg:hidden"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 4v15M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function ArrowRight() {
  return (
    <span
      aria-hidden="true"
      className="hidden w-9 shrink-0 items-center justify-center text-accent lg:flex"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function ProjectCase({ study }: { study: CaseStudy }) {
  const { previous, next } = getCaseStudyNeighbours(study.slug);
  const galleryDesktop = study.screenshots.filter(
    (shot) => shot.device === "desktop" && shot.src !== study.portfolio.home,
  );
  const mobileShots = study.screenshots.filter((shot) => shot.device === "mobile");
  const totalDesktop = study.screenshots.filter((shot) => shot.device === "desktop").length;

  return (
    <article>
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="bg-ledger pointer-events-none absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-52 -top-72 h-[760px] w-[760px] rounded-full bg-[radial-gradient(circle_at_center,rgba(140,123,255,0.18),rgba(110,139,255,0.05)_42%,transparent_68%)]"
        />

        <div className="relative mx-auto max-w-shell px-5 pb-14 pt-8 sm:px-8 lg:px-14 lg:pb-20 lg:pt-10">
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint"
          >
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <li>
                <Link href="/" className="transition hover:text-accent">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-faint/60">
                /
              </li>
              <li>
                <Link href="/#work" className="transition hover:text-accent">
                  Work
                </Link>
              </li>
              <li aria-hidden="true" className="text-faint/60">
                /
              </li>
              <li className="text-muted" aria-current="page">
                {study.name}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-16">
            <div className="min-w-0">
              <p className="eyebrow">
                Case study {study.index} — {study.eyebrow}
              </p>
              <h1
                id="case-title"
                className="mt-6 font-serif text-[52px] leading-[0.94] tracking-[-0.012em] sm:text-[68px] lg:text-[80px] xl:text-[90px]"
              >
                {study.name}
              </h1>
              <p className="mt-5 max-w-[23em] font-serif text-[25px] italic leading-[1.28] text-ink/90 sm:text-[30px]">
                {study.tagline}
              </p>
              <p className="mt-5 max-w-[40em] text-[16.5px] leading-[1.8] text-muted">
                {study.summary}
              </p>

              <dl className="mt-8 grid grid-cols-2 border-y border-line sm:grid-cols-4">
                {study.metrics.map((metric, index) => (
                  <div
                    key={metric.label}
                    className={`py-4 pr-3 ${index > 0 ? "border-l border-line pl-3 sm:pl-4" : ""} ${
                      index >= 2 ? "border-t border-line sm:border-t-0" : ""
                    } ${index === 2 ? "sm:border-l sm:border-line sm:pl-4" : ""}`}
                  >
                    <dt className="sr-only">{metric.label}</dt>
                    <dd>
                      <span className="block font-serif text-[27px] leading-none text-ink lg:text-[31px]">
                        {metric.value}
                      </span>
                      <span className="mt-2 block font-mono text-[9px] uppercase leading-[1.55] tracking-[0.1em] text-faint">
                        {metric.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {study.live ? (
                  <a
                    href={study.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent min-h-[52px] px-6 text-[12px] tracking-[0.16em]"
                  >
                    Live demo
                    <IconArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null}
                <a
                  href={study.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline min-h-[52px] px-5 text-[11.5px]"
                >
                  Source code
                  <IconArrowUpRight className="h-4 w-4" />
                </a>
                {study.verified ? (
                  <a
                    href={study.verified.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline min-h-[52px] px-5 text-[11.5px]"
                  >
                    <IconCheck className="h-4 w-4 text-accent" />
                    Verified contract
                  </a>
                ) : null}
              </div>

              {study.address ? (
                <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-line-soft pt-4 font-mono text-[10px] tracking-[0.04em] text-faint">
                  <span className="uppercase tracking-[0.16em] text-accent">Sepolia</span>
                  <span className="break-all text-muted">{study.address}</span>
                </p>
              ) : null}
            </div>

            <div className="min-w-0">
              <figure>
                <BrowserFrame
                  src={study.portfolio.home}
                  alt={study.portfolio.homeAlt}
                  url={study.live ?? study.source}
                  priority
                  sizes="(min-width: 1024px) 620px, 94vw"
                />
                <figcaption className="mt-3.5 flex items-start justify-between gap-6 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.13em] text-faint">
                  <span>
                    Fig. {study.index}.1 — <span className="text-muted">{study.portfolio.caption}</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </header>

      {/* Role + stack */}
      <div data-reveal className="border-b border-line bg-surface/40">
        <div className="mx-auto grid max-w-shell gap-7 px-5 py-8 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-14">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">Role</p>
            <p className="mt-3 max-w-[46em] text-[15.5px] leading-[1.75] text-ink/90">{study.role}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">Stack</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {study.stack.map((item) => (
                <li
                  key={item}
                  className="border border-line px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-shell space-y-20 px-5 py-16 sm:px-8 lg:space-y-24 lg:px-14 lg:py-24">
        <CaseSection id="problem" label="01 — Problem & approach" title={<>What it had to solve, and how it does.</>}>
          <div>
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
              The problem
            </h3>
            <div className="mt-4 space-y-4">
              {study.problem.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="max-w-[44em] text-[16px] leading-[1.82] text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <h3 className="mt-10 font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
              The approach
            </h3>
            <div className="mt-4 space-y-4">
              {study.solution.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="max-w-[44em] text-[16px] leading-[1.82] text-ink/88">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </CaseSection>

        <CaseSection
          id="screenshots"
          label="02 — Screenshots"
          title={
            <>
              The product, <em className="italic text-accent">on screen.</em>
            </>
          }
          wide
        >
          <div
            className={`grid gap-x-8 gap-y-11 ${
              galleryDesktop.length > 1 ? "lg:grid-cols-2" : ""
            }`}
          >
            {galleryDesktop.map((shot, index) => (
              <figure
                key={shot.src}
                className={`min-w-0 ${galleryDesktop.length === 1 ? "max-w-[880px]" : ""}`}
              >
                <BrowserFrame
                  src={shot.src}
                  alt={shot.alt}
                  url={study.live ?? study.source}
                  sizes={
                    galleryDesktop.length > 1
                      ? "(min-width: 1024px) 600px, 94vw"
                      : "(min-width: 1024px) 880px, 94vw"
                  }
                />
                <figcaption className="mt-3.5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.13em] text-faint">
                  Fig. {study.index}.{index + 2} of {totalDesktop} —{" "}
                  <span className="text-muted">{shot.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          {mobileShots.length > 0 ? (
            <div className="mt-14 grid items-center gap-9 border-t border-line-soft pt-12 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
                {mobileShots.map((shot) => (
                  <figure key={shot.src}>
                    <PhoneFrame
                      src={shot.src}
                      alt={shot.alt}
                      sizes="(min-width: 1024px) 250px, 62vw"
                    />
                    <figcaption className="mt-4 text-center font-mono text-[9.5px] uppercase tracking-[0.13em] text-faint">
                      Fig. {study.index}.{totalDesktop + 1} — <span className="text-muted">{shot.caption}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent">
                  Mobile &amp; capture notes
                </p>
                <h3 className="mt-4 max-w-[16em] font-serif text-[32px] leading-[1.08] sm:text-[38px]">
                  Every frame is a real screenshot.
                </h3>
                <p className="mt-5 max-w-[36em] text-[15px] leading-[1.8] text-muted">
                  Desktop captures are taken at 1440&times;900. Phone captures are taken at
                  390&times;844 at 2&times; pixel density. States are read-only, exactly as a
                  visitor without a wallet sees them &mdash; no interface was staged and no
                  on-chain value was invented. Images are only resized and compressed.
                </p>
                <p className="mt-4 max-w-[36em] text-[14px] leading-[1.75] text-faint">
                  Wallet-connected states are not shown here yet; they will be added from real
                  transactions only.
                </p>
              </div>
            </div>
          ) : null}
        </CaseSection>

        <CaseSection
          id="architecture"
          label="03 — Architecture"
          title={
            <>
              How the pieces <em className="italic text-accent">connect.</em>
            </>
          }
          wide
        >
          <ol className="flex flex-col lg:flex-row lg:items-stretch">
            {study.architecture.layers.map((layer, index) => (
              <li key={layer.label} className="flex min-w-0 flex-1 flex-col lg:flex-row lg:items-stretch">
                <div className="edge-gradient glow-hover flex min-w-0 flex-1 flex-col rounded-[3px] border border-line bg-surface/60 p-5 sm:p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    Layer {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-serif text-[26px] leading-none text-ink">{layer.label}</h3>
                  <ul className="mt-5 space-y-2.5 border-t border-line-soft pt-4">
                    {layer.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[13.5px] leading-[1.6] text-muted">
                        <span
                          aria-hidden="true"
                          className="mt-[0.62em] h-1 w-1 shrink-0 bg-accent/80"
                        />
                        <span className="break-words">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {index < study.architecture.layers.length - 1 ? (
                  <>
                    <ArrowDown />
                    <ArrowRight />
                  </>
                ) : null}
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-[52em] border-l border-accent/50 pl-4 text-[14.5px] leading-[1.78] text-muted">
            {study.architecture.note}
          </p>
        </CaseSection>

        <CaseSection id="decisions" label="04 — Decisions & trade-offs" title={<>The choices behind the code.</>}>
          <ol className="border-t border-line">
            {study.decisions.map((decision, index) => (
              <li
                key={decision.title}
                className="grid gap-3 border-b border-line py-6 sm:grid-cols-[44px_1fr] sm:gap-5"
              >
                <span className="font-serif text-[28px] leading-none text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[16.5px] font-medium leading-snug text-ink">{decision.title}</h3>
                  <p className="mt-2.5 max-w-[44em] text-[15px] leading-[1.8] text-muted">
                    {decision.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection id="security" label="05 — Security & tests" title={<>What the code guards against.</>}>
          <div>
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
              Security decisions
            </h3>
            <ul className="mt-4 border-t border-line-soft">
              {study.security.map((item) => (
                <li
                  key={item.slice(0, 44)}
                  className="flex gap-3.5 border-b border-line-soft py-3.5 text-[15px] leading-[1.78] text-ink/88"
                >
                  <IconCheck className="mt-[5px] h-3.5 w-3.5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
              Test results
            </h3>
            <ul className="mt-4 border-t border-line">
              {study.tests.map((test) => (
                <li
                  key={test.name}
                  className="grid gap-2 border-b border-line py-5 sm:grid-cols-[0.36fr_0.64fr] sm:gap-6"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                      {test.name}
                    </p>
                    <p className="mt-2 font-serif text-[25px] leading-[1.1] text-ink">{test.result}</p>
                  </div>
                  <p className="max-w-[40em] text-[14px] leading-[1.75] text-muted sm:pt-0.5">
                    {test.detail}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-5 flex gap-3 border border-accent/30 bg-bg/60 p-4 text-[14px] leading-[1.75] text-ink/88 sm:p-5">
              <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 bg-accent" />
              <span>{study.testNote}</span>
            </p>

            {study.address ? (
              <div className="mt-8 border border-line bg-surface/50 p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  Deployed contract · Sepolia
                </p>
                <p className="mt-3 break-all font-mono text-[12.5px] leading-relaxed text-ink">
                  {study.address}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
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

        <CaseSection id="limits" label="06 — Limits & next steps" title={<>What it does not do yet.</>}>
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
            <div>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
                Known limitations
              </h3>
              <ul className="mt-4 border-t border-line-soft">
                {study.limitations.map((item) => (
                  <li
                    key={item.slice(0, 44)}
                    className="flex gap-3.5 border-b border-line-soft py-3.5 text-[14.5px] leading-[1.78] text-muted"
                  >
                    <span aria-hidden="true" className="mt-[0.72em] h-1.5 w-1.5 shrink-0 bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
                Next steps
              </h3>
              <ol className="mt-4 border-t border-line-soft">
                {study.nextSteps.map((item, index) => (
                  <li
                    key={item.slice(0, 44)}
                    className="flex gap-3.5 border-b border-line-soft py-3.5 text-[14.5px] leading-[1.78] text-muted"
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
          label="07 — Code excerpt"
          title={
            <>
              One piece worth <em className="italic text-accent">reading.</em>
            </>
          }
          wide
        >
          <figure className="edge-gradient relative overflow-hidden rounded-[4px] border border-line bg-[#06050c]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l border-t border-accent"
            />
            <figcaption className="flex flex-col gap-2 border-b border-line bg-surface/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
              <span className="font-mono text-[11px] tracking-[0.04em] text-accent">
                {study.excerpt.file}
              </span>
              <span className="max-w-[42em] text-[13.5px] leading-[1.65] text-muted sm:text-right">
                {study.excerpt.note}
              </span>
            </figcaption>
            <div
              role="region"
              aria-label={`Code excerpt from ${study.excerpt.file}`}
              tabIndex={0}
              className="overflow-x-auto p-5 sm:p-7"
            >
              <pre className="font-mono text-[12.5px] leading-[1.85] text-ink/90 sm:text-[13.5px]">
                <code>{study.excerpt.code}</code>
              </pre>
            </div>
          </figure>
        </CaseSection>

        {/* Close */}
        <section
          aria-label="Project links"
          data-reveal
          className="grid gap-6 border-t border-line pt-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12"
        >
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent">
              See it running
            </p>
            <p className="mt-3 max-w-[38em] text-[16px] leading-[1.75] text-muted">
              Open the live demo on Sepolia, read the source on GitHub, or check the verified
              contract yourself. Every link goes to the real deployment.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {study.live ? (
              <a
                href={study.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent min-h-[50px] px-5 text-[11.5px] tracking-[0.16em]"
              >
                Live demo
                <IconArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}
            <a
              href={study.source}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline min-h-[50px] px-5 text-[11px]"
            >
              Source code
              <IconArrowUpRight className="h-4 w-4" />
            </a>
            {study.verified ? (
              <a
                href={study.verified.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline min-h-[50px] px-5 text-[11px]"
              >
                Verified contract
                <IconCheck className="h-4 w-4 text-accent" />
              </a>
            ) : null}
          </div>
        </section>
      </div>

      {/* Prev / next */}
      <nav aria-label="More case studies" className="border-t border-line bg-surface/35">
        <div className="mx-auto max-w-shell px-5 py-10 sm:px-8 lg:px-14">
          <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
            {previous ? (
              <Link
                href={`/projects/${previous.slug}`}
                className="group bg-bg p-6 transition hover:bg-raised sm:p-7"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  ← Previous case study
                </span>
                <span className="mt-3 block font-serif text-[30px] leading-none text-ink transition group-hover:text-accent">
                  {previous.name}
                </span>
                <span className="mt-2.5 block text-[13.5px] text-muted">{previous.eyebrow}</span>
              </Link>
            ) : (
              <Link href="/#work" className="group bg-bg p-6 transition hover:bg-raised sm:p-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  ← Back to
                </span>
                <span className="mt-3 block font-serif text-[30px] leading-none text-ink transition group-hover:text-accent">
                  All work
                </span>
                <span className="mt-2.5 block text-[13.5px] text-muted">
                  Featured contracts and the wider ledger.
                </span>
              </Link>
            )}

            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="group bg-bg p-6 text-left transition hover:bg-raised sm:p-7 sm:text-right"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  Next case study →
                </span>
                <span className="mt-3 block font-serif text-[30px] leading-none text-ink transition group-hover:text-accent">
                  {next.name}
                </span>
                <span className="mt-2.5 block text-[13.5px] text-muted">{next.eyebrow}</span>
              </Link>
            ) : (
              <Link
                href="/#contact"
                className="group bg-bg p-6 transition hover:bg-raised sm:p-7 sm:text-right"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  Next →
                </span>
                <span className="mt-3 block font-serif text-[30px] leading-none text-ink transition group-hover:text-accent">
                  Get in touch
                </span>
                <span className="mt-2.5 block text-[13.5px] text-muted">
                  Open to full-time, freelance and remote work.
                </span>
              </Link>
            )}
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-[14px] text-muted transition hover:text-accent"
            >
              All case studies
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <HireMeButton variant="inline" className="w-full sm:w-auto" />
          </div>
        </div>
      </nav>
    </article>
  );
}
