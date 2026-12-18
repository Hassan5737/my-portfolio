import {
  evidenceGroups,
  evidenceStats,
  limitations,
  malwareAnalysis,
} from "@/data/security";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Disclosure } from "@/components/ui/Disclosure";
import { IconArrowUpRight } from "@/components/ui/icons";

export function Security() {
  return (
    <section
      id="security"
      aria-labelledby="security-title"
      className="relative scroll-mt-24 overflow-hidden border-y border-line bg-surface/45 py-14 sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="bg-ledger pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-shell px-5 sm:px-8 lg:px-14">
        <SectionHeading
          id="security-title"
          label="02 — Security & testing"
          title={
            <>
              Trust is shown, <em className="italic text-accent">not claimed.</em>
            </>
          }
          intro="The safeguards the code actually shows, the failure paths the suites cover and the limits I will not hide."
        />

        <dl data-reveal className="mt-10 grid grid-cols-2 border-y border-line lg:mt-12 lg:grid-cols-4">
          {evidenceStats.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-5 pr-4 sm:pr-6 ${
                index % 2 !== 0 ? "border-l border-line pl-4 sm:pl-6" : ""
              } ${index >= 2 ? "border-t border-line lg:border-t-0" : ""} ${
                index === 2 ? "lg:border-l lg:border-line lg:pl-6" : ""
              } ${index === 0 ? "lg:pl-0" : ""}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-serif text-[34px] leading-none text-ink sm:text-[44px]">
                  {stat.value}
                </span>
                <span className="mt-2.5 block font-mono text-[10px] uppercase leading-[1.6] tracking-[0.12em] text-accent">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <p data-reveal className="mt-5 max-w-[58em] text-[14px] leading-[1.7] text-muted">
          <span className="text-ink">Tests and coverage are not a security audit.</span> Every
          contract here is a testnet or educational build.
        </p>

        <aside
          data-reveal
          className="edge-gradient glow-hover relative mt-10 rounded-[3px] border border-accent/30 bg-bg/75 p-5 sm:p-7 lg:mt-12 lg:p-8"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-px -top-px h-6 w-6 border-l border-t border-accent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -right-px h-6 w-6 border-b border-r border-accent"
          />
          <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-12">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent">
                Security judgment — a real incident
              </p>
              <h3 className="mt-3 max-w-[26em] font-serif text-[24px] leading-[1.14] text-ink sm:text-[30px]">
                {malwareAnalysis.title}
              </h3>
              <p className="mt-3 max-w-[52em] text-[14px] leading-[1.72] text-muted">
                {malwareAnalysis.summary}
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0">
              <p className="max-w-[28em] text-[13.5px] leading-[1.7] text-muted">
                {malwareAnalysis.takeaway}
              </p>
              <a
                href={malwareAnalysis.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline min-h-[44px] px-4 text-[10.5px]"
              >
                {malwareAnalysis.linkLabel}
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </aside>

        <Disclosure
          className="mt-8"
          summary="Show details"
          meta="Evidence, numbers and limitations"
        >
          <div className="pt-4">
            <p className="eyebrow">What the numbers cover</p>
            <dl className="mt-4 grid gap-x-10 gap-y-4 border-t border-line-soft pt-4 sm:grid-cols-2">
              {evidenceStats.map((stat) => (
                <div key={stat.label} className="grid grid-cols-[58px_1fr] gap-3">
                  <dt className="font-serif text-[22px] leading-none text-accent">{stat.value}</dt>
                  <dd className="text-[13.5px] leading-[1.65] text-muted">{stat.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8 xl:gap-12">
            {evidenceGroups.map((group) => (
              <div key={group.index}>
                <div className="flex items-baseline gap-4 border-b border-line pb-4">
                  <span className="font-serif text-[26px] leading-none text-accent">
                    {group.index}
                  </span>
                  <div>
                    <h3 className="font-serif text-[23px] leading-tight text-ink">{group.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{group.intro}</p>
                  </div>
                </div>

                <ul>
                  {group.items.map((item) => (
                    <li key={item.title} className="border-b border-line-soft py-4">
                      <h4 className="text-[14.5px] font-medium leading-snug text-ink">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-[13.5px] leading-[1.7] text-muted">{item.body}</p>
                      {item.projects ? (
                        <p className="mt-2.5 flex flex-wrap gap-1.5">
                          {item.projects.map((project) => (
                            <span
                              key={project}
                              className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-faint"
                            >
                              {project}
                            </span>
                          ))}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 border-t border-line pt-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-14">
            <div>
              <p className="eyebrow">Honesty</p>
              <h3 className="mt-4 max-w-[12em] font-serif text-[27px] leading-[1.08] text-ink sm:text-[32px]">
                What these numbers do not prove.
              </h3>
              <p className="mt-4 max-w-[28em] text-[14px] leading-[1.7] text-muted">
                Coverage is never presented as an audit. The limitations below are specific because
                vague disclaimers are not useful to a recruiter or a client.
              </p>
            </div>
            <ul className="border-t border-line-soft">
              {limitations.map((limitation) => (
                <li
                  key={limitation}
                  className="flex gap-4 border-b border-line-soft py-3.5 text-[13.5px] leading-[1.7] text-muted"
                >
                  <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 bg-accent" />
                  <span>{limitation}</span>
                </li>
              ))}
            </ul>
          </div>
        </Disclosure>
      </div>
    </section>
  );
}
