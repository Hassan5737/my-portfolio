import { certifications, education, experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconArrowUpRight, IconCheck } from "@/components/ui/icons";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-28 py-14 sm:py-16 lg:py-20">
      <div className="shell">
        <SectionHeading
          id="experience-title"
          label="Experience & education"
          title={
            <>
              Where I&rsquo;ve taught, tested <span className="serif-accent">and shipped.</span>
            </>
          }
          intro="Teaching, two Digital Egypt Pioneers Program tracks, an ITI internship and freelance work — alongside a STEM education degree and CS50x."
        />

        <div className="mt-11 grid gap-10 lg:grid-cols-[0.62fr_0.38fr] lg:gap-14">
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
                      <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-accent">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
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
                            <span aria-hidden="true" className="mt-[0.62em] h-1 w-1 shrink-0 rounded-full bg-faint" />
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
            <div className="rounded-[18px] border border-line bg-surface p-5">
              <h3 className="label">Education</h3>
              {education.map((item) => (
                <div key={item.institution} className="mt-3">
                  <p className="text-[16px] font-medium leading-snug text-ink">{item.institution}</p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[18px] border border-line bg-surface p-5">
              <h3 className="label">Certification</h3>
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
