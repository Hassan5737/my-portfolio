import type { ReactNode } from "react";
import {
  backendProject,
  moreBlockchainProjects,
  type MoreProject,
} from "@/data/projects";
import { learningItems } from "@/data/learning";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconArrowUpRight } from "@/components/ui/icons";

function ExternalText({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-[13px] text-muted underline decoration-line underline-offset-4 transition hover:text-accent hover:decoration-accent/60"
    >
      {children}
      <IconArrowUpRight className="h-3.5 w-3.5" />
    </a>
  );
}

function MoreBlockchainRow({ project }: { project: MoreProject }) {
  return (
    <article className="grid gap-5 border-t border-line py-8 first:border-t-0 lg:grid-cols-[0.32fr_0.42fr_0.26fr] lg:gap-10">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
          {project.index}
        </p>
        <h4 className="mt-2.5 font-serif text-[28px] leading-[1.05] text-ink sm:text-[31px]">
          {project.name}
        </h4>
        <p className="mt-3 max-w-[26em] text-[14px] leading-[1.7] text-muted">{project.tagline}</p>
      </div>

      <div>
        <p className="max-w-[42em] text-[14.5px] leading-[1.78] text-muted">{project.description}</p>
        {project.note ? (
          <p className="mt-3 max-w-[42em] border-l border-accent/50 pl-3.5 text-[13px] leading-[1.7] text-faint">
            {project.note}
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <ExternalText href={project.repo}>Source code</ExternalText>
          {project.verifiedLinks.map((link) => (
            <ExternalText key={link.href} href={link.href}>
              {link.label}
            </ExternalText>
          ))}
        </div>
      </div>

      <dl className="flex gap-8 lg:flex-col lg:gap-4 lg:justify-self-end">
        {project.metrics.map((metric) => (
          <div key={metric.label}>
            <dt className="sr-only">{metric.label}</dt>
            <dd>
              <span className="block font-serif text-[26px] leading-none text-ink">
                {metric.value}
              </span>
              <span className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
                {metric.label}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export function MoreWork() {
  return (
    <section
      id="more"
      aria-labelledby="more-title"
      className="scroll-mt-24 border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-shell px-5 sm:px-8 lg:px-14">
        <SectionHeading
          id="more-title"
          label="04 — More work"
          title={
            <>
              The wider <em className="italic text-accent">ledger.</em>
            </>
          }
          intro="Beyond the four featured contracts: more Solidity builds, a team backend, and the learning repositories that support the main work without competing with it."
        />

        <div className="mt-12 lg:mt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-serif text-[28px] leading-none text-ink sm:text-[32px]">
              More blockchain work
            </h3>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
              Solidity · Foundry · Sepolia
            </p>
          </div>
          <div data-reveal className="mt-6 border-b border-line">
            {moreBlockchainProjects.map((project) => (
              <MoreBlockchainRow key={project.repo} project={project} />
            ))}
          </div>
        </div>

        <div
          data-reveal
          className="mt-16 grid gap-9 border-t border-line pt-12 lg:grid-cols-[0.3fr_0.7fr] lg:gap-14"
        >
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent">
              Backend &amp; team
            </p>
            <h3 className="mt-4 font-serif text-[36px] leading-none text-ink sm:text-[42px]">
              {backendProject.name}
            </h3>
            <p className="mt-4 max-w-[24em] text-[14px] leading-[1.7] text-muted">
              {backendProject.eyebrow}
            </p>
            <p className="mt-6 max-w-[26em] text-[14.5px] leading-[1.78] text-ink/85">
              {backendProject.role}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5">
              <ExternalText href={backendProject.repo}>Repository</ExternalText>
              {backendProject.verified ? (
                <ExternalText href={backendProject.verified.href}>
                  {backendProject.verified.label}
                </ExternalText>
              ) : null}
              {backendProject.sourcify ? (
                <ExternalText href={backendProject.sourcify.href}>
                  {backendProject.sourcify.label}
                </ExternalText>
              ) : null}
            </div>
          </div>

          <div className="edge-gradient glow-hover rounded-[3px] border border-line bg-surface/40 p-6 sm:p-8">
            <p className="max-w-[52em] text-[16px] leading-[1.8] text-ink/90">
              {backendProject.description}
            </p>
            <ul className="mt-6 border-t border-line-soft">
              {backendProject.evidence.map((point) => (
                <li
                  key={point.slice(0, 40)}
                  className="flex gap-4 border-b border-line-soft py-3.5 text-[14px] leading-[1.72] text-muted"
                >
                  <span aria-hidden="true" className="mt-[0.68em] h-1.5 w-1.5 shrink-0 bg-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-faint">
              {backendProject.stack.join(" · ")}
            </p>
          </div>
        </div>

        <div data-reveal className="mt-16 border-t border-line pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-serif text-[28px] leading-none text-ink sm:text-[32px]">
              Learning &amp; foundations
            </h3>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
              Repositories · practice · notes
            </p>
          </div>

          <ul className="mt-7 grid border-t border-line-soft sm:grid-cols-2 sm:gap-x-10">
            {learningItems.map((item) => (
              <li key={item.href} className="min-w-0 border-b border-line-soft">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline gap-3 py-3.5 sm:gap-4"
                >
                  <span className="w-[62px] shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-accent sm:w-[74px]">
                    {item.tag}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block break-words text-[14.5px] leading-snug text-ink transition [overflow-wrap:anywhere] group-hover:text-accent">
                      {item.name}
                    </span>
                    <span className="mt-1 block break-words text-[13px] leading-[1.65] text-faint [overflow-wrap:anywhere]">
                      {item.description}
                      {item.note ? <span className="text-muted"> · {item.note}</span> : null}
                    </span>
                  </span>
                  <IconArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-faint transition group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
