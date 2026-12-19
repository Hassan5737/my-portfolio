import type { ReactNode } from "react";
import {
  backendProject,
  moreBlockchainProjects,
  type MoreProject,
} from "@/data/projects";
import { learningItems } from "@/data/learning";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Disclosure } from "@/components/ui/Disclosure";
import { IconArrowUpRight } from "@/components/ui/icons";

function ExternalText({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-[13px] text-muted transition hover:text-accent"
    >
      {children}
      <IconArrowUpRight className="h-3.5 w-3.5" />
    </a>
  );
}

function MoreBlockchainRow({ project }: { project: MoreProject }) {
  return (
    <article className="grid gap-4 border-t border-line-soft py-6 first:border-t-0 first:pt-0 sm:grid-cols-[0.42fr_0.58fr] sm:gap-8">
      <div className="min-w-0">
        <h4 className="display text-[19px] leading-tight text-ink">{project.name}</h4>
        <p className="mt-1.5 max-w-[26em] text-[13.5px] leading-[1.6] text-muted">{project.tagline}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <ExternalText href={project.repo}>Source code</ExternalText>
          {project.verifiedLinks.map((link) => (
            <ExternalText key={link.href} href={link.href}>
              {link.label}
            </ExternalText>
          ))}
        </div>
      </div>

      <div className="min-w-0">
        <p className="max-w-[42em] text-[13.5px] leading-[1.7] text-muted">{project.description}</p>
        {project.note ? (
          <p className="mt-2.5 max-w-[42em] border-l border-accent pl-3 text-[12.5px] leading-[1.6] text-faint">
            {project.note}
          </p>
        ) : null}
        <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="flex items-baseline gap-1.5">
              <dt className="sr-only">{metric.label}</dt>
              <dd className="flex items-baseline gap-1.5">
                <span className="font-display text-[14px] font-medium text-ink">{metric.value}</span>
                <span className="text-[12px] text-faint">{metric.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export function MoreWork() {
  return (
    <section id="more" aria-labelledby="more-title" className="scroll-mt-28 py-14 sm:py-16 lg:py-20">
      <div className="shell">
        <SectionHeading
          id="more-title"
          label="More work"
          title={
            <>
              The wider <span className="serif-accent">ledger.</span>
            </>
          }
          intro="More Solidity builds, a team backend and the learning repositories behind the main work."
        />

        <div className="mt-11">
          <h3 className="text-[16px] font-medium text-ink">More blockchain work</h3>
          <div data-reveal className="mt-4">
            {moreBlockchainProjects.map((project) => (
              <MoreBlockchainRow key={project.repo} project={project} />
            ))}
          </div>
        </div>

        <div
          data-reveal
          className="mt-10 grid gap-6 rounded-[22px] border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[0.36fr_0.64fr] lg:gap-12"
        >
          <div>
            <p className="label">Backend &amp; team</p>
            <h3 className="display mt-3 text-[24px] leading-none text-ink">{backendProject.name}</h3>
            <p className="mt-3 max-w-[24em] text-[13.5px] leading-[1.65] text-muted">
              {backendProject.eyebrow}
            </p>
            <p className="mt-4 max-w-[28em] text-[13.5px] leading-[1.7] text-ink">
              {backendProject.role}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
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

          <div>
            <p className="max-w-[52em] text-[14.5px] leading-[1.75] text-muted">
              {backendProject.description}
            </p>
            <Disclosure
              className="mt-5"
              summary="EduFlow evidence"
              meta={`${backendProject.evidence.length} checks`}
            >
              <ul>
                {backendProject.evidence.map((point) => (
                  <li
                    key={point.slice(0, 40)}
                    className="flex gap-3 border-t border-line-soft py-3 text-[13.5px] leading-[1.68] text-muted last:border-b"
                  >
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Disclosure>
            <p className="mt-4 font-mono text-[11px] leading-relaxed text-faint">
              {backendProject.stack.join(" · ")}
            </p>
          </div>
        </div>

        <div data-reveal className="mt-6">
          <Disclosure summary="Learning & foundations" meta={`${learningItems.length} repositories`}>
            <ul className="grid sm:grid-cols-2 sm:gap-x-10">
              {learningItems.map((item) => (
                <li key={item.href} className="min-w-0 border-t border-line-soft">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-baseline gap-3 py-3 sm:gap-4"
                  >
                    <span className="w-[58px] shrink-0 font-mono text-[10.5px] text-faint sm:w-[70px]">
                      {item.tag}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block break-words text-[14px] leading-snug text-ink transition [overflow-wrap:anywhere] group-hover:text-accent">
                        {item.name}
                      </span>
                      <span className="mt-1 block break-words text-[12.5px] leading-[1.6] text-faint [overflow-wrap:anywhere]">
                        {item.description}
                        {item.note ? <span className="text-muted"> · {item.note}</span> : null}
                      </span>
                    </span>
                    <IconArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-faint transition group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </Disclosure>
        </div>
      </div>
    </section>
  );
}
