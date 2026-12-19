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
    <section id="security" aria-labelledby="security-title" className="scroll-mt-28 py-10 sm:py-12 lg:py-14">
      <div className="shell">
        <SectionHeading
          id="security-title"
          title={
            <>
              Trust is shown, not claimed.
            </>
          }
          intro="The safeguards the code actually shows, the failure paths the suites cover and the limits I will not hide."
        />

        <dl data-reveal className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {evidenceStats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-[32px] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[38px]">
                  {stat.value}
                </span>
                <span className="mt-2.5 block text-[12.5px] leading-snug text-muted">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <p data-reveal className="mt-6 max-w-[58em] text-[13.5px] leading-[1.7] text-faint">
          <span className="text-muted">Tests and coverage are not a security audit.</span> Every
          contract here is a testnet or educational build.
        </p>

        <aside
          data-reveal
          className="mt-9 grid gap-7 rounded-[20px] bg-surface shadow-[var(--shadow-soft)] p-6 sm:p-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end lg:gap-12"
        >
          <div>
            <h3 className="display mt-3 max-w-[26em] text-[22px] leading-[1.2] sm:text-[26px]">
              {malwareAnalysis.title}
            </h3>
            <p className="mt-3 max-w-[52em] text-[14.5px] leading-[1.75] text-muted">
              {malwareAnalysis.summary}
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:border-l lg:border-line-soft lg:pl-8">
            <p className="max-w-[26em] text-[13.5px] leading-[1.7] text-muted">
              {malwareAnalysis.takeaway}
            </p>
            <a
              href={malwareAnalysis.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass h-11 px-4 text-[13.5px]"
            >
              {malwareAnalysis.linkLabel}
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </aside>

        <Disclosure
          className="mt-6"
          summary="The evidence behind those numbers"
          meta="Tests, failure paths and limitations"
        >
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {evidenceGroups.map((group) => (
              <div key={group.index}>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11.5px] text-accent">{group.index}</span>
                  <h3 className="text-[16px] font-medium leading-snug text-ink">{group.title}</h3>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{group.intro}</p>

                <ul className="mt-4">
                  {group.items.map((item) => (
                    <li key={item.title} className="border-t border-line-soft py-3.5">
                      <h4 className="text-[14px] font-medium leading-snug text-ink">{item.title}</h4>
                      <p className="mt-1.5 text-[13.5px] leading-[1.7] text-muted">{item.body}</p>
                      {item.projects ? (
                        <p className="mt-2 flex flex-wrap gap-1.5">
                          {item.projects.map((project) => (
                            <span key={project} className="chip">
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

          <div className="mt-10 grid gap-6 border-t border-line-soft pt-8 lg:grid-cols-[0.36fr_0.64fr] lg:gap-14">
            <div>
              <h3 className="display mt-3 max-w-[13em] text-[22px] leading-[1.15]">
                What these numbers do not prove.
              </h3>
              <p className="mt-3 max-w-[28em] text-[13.5px] leading-[1.7] text-muted">
                Coverage is never presented as an audit. The limitations below are specific because
                vague disclaimers are not useful to a recruiter or a client.
              </p>
            </div>
            <ul>
              {limitations.map((limitation) => (
                <li
                  key={limitation}
                  className="flex gap-3.5 border-t border-line-soft py-3.5 text-[13.5px] leading-[1.7] text-muted last:border-b"
                >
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
