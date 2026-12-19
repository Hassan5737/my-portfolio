import { certifications, education, experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconArrowUpRight, IconCheck } from "@/components/ui/icons";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-28 py-10 sm:py-12 lg:py-14">
      <div className="shell">
        <SectionHeading
          id="experience-title"
          title={
            <>
              Where I&rsquo;ve taught, tested and shipped.
            </>
          }
          intro="Teaching, two Digital Egypt Pioneers Program tracks, an ITI internship and freelance work — alongside a STEM education degree and CS50x."
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-[0.62fr_0.38fr] lg:gap-14">
          <div data-reveal>
            <h3 className="text-[16px] font-medium text-ink">Experience</h3>
            <ol className="mt-4">
              {experience.map((item) => (
                <li
                  key={`${item.role}-${item.org}`}
                  className="grid gap-1.5 border-t border-line-soft py-5 sm:grid-cols-[0.32fr_0.68fr] sm:gap-6"
                >
                  <div>
                    <p className="font-mono text-[11px] leading-relaxed text-faint">{item.period}</p>
                    {item.current ? (
                      <p className="mt-1.5 font-mono text-[11px] text-muted">
                        Current
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <h4 className="text-[16px] font-medium leading-snug text-ink">{item.role}</h4>
                    <p className="mt-1 text-[13.5px] text-muted">{item.org}</p>
                    {item.points.length > 0 ? (
                      <ul className="mt-2.5 space-y-1.5">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-3 text-[13.5px] leading-[1.65] text-muted">
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div data-reveal data-reveal-delay="1" className="space-y-5">
            <div className="rounded-[18px] bg-surface shadow-[var(--shadow-soft)] p-5">
              <h3 className="text-[15px] font-medium text-ink">Education</h3>
              {education.map((item) => (
                <div key={item.institution} className="mt-3">
                  <p className="text-[16px] font-medium leading-snug text-ink">{item.institution}</p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[18px] bg-surface shadow-[var(--shadow-soft)] p-5">
              <h3 className="text-[15px] font-medium text-ink">Certification</h3>
              {certifications.map((cert) => (
                <div key={cert.name} className="mt-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-[16px] font-medium leading-snug text-ink">{cert.name}</p>
                    <span className="font-mono text-[11px] text-faint">{cert.year}</span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] text-muted">{cert.issuer}</p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{cert.note}</p>
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3.5 inline-flex items-center gap-2 text-[13px] text-ink transition hover:text-accent"
                  >
                    <IconCheck className="h-3.5 w-3.5 text-accent" />
                    Verified certificate
                    <IconArrowUpRight className="h-3.5 w-3.5 text-faint" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
