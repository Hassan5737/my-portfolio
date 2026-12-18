import { certifications, education, experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconArrowUpRight, IconCheck } from "@/components/ui/icons";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-24 border-t border-line bg-surface/35 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-shell px-5 sm:px-8 lg:px-14">
        <SectionHeading
          id="experience-title"
          label="05 — Experience & education"
          title={
            <>
              Where I&rsquo;ve taught, tested <em className="italic text-accent">and shipped.</em>
            </>
          }
          intro="Teaching, two Digital Egypt Pioneers Program tracks, an ITI internship and freelance work — alongside a STEM education degree and CS50x."
        />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[0.62fr_0.38fr] lg:gap-16">
          <div data-reveal>
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
              Experience
            </h3>
            <ol className="mt-5 border-t border-line">
              {experience.map((item, index) => (
                <li
                  key={`${item.role}-${item.org}`}
                  className="grid gap-2 border-b border-line py-6 sm:grid-cols-[0.3fr_0.7fr] sm:gap-6"
                >
                  <div>
                    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {item.current ? (
                        <span className="inline-flex items-center gap-1.5 text-faint">
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                          Current
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-2 font-mono text-[11px] leading-relaxed tracking-[0.04em] text-muted">
                      {item.period}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-serif text-[26px] leading-[1.1] text-ink">{item.role}</h4>
                    <p className="mt-1.5 text-[14.5px] text-ink/80">{item.org}</p>
                    {item.points.length > 0 ? (
                      <ul className="mt-3 space-y-1.5">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="flex gap-3 text-[14px] leading-[1.7] text-muted"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.68em] h-1 w-1 shrink-0 bg-accent/80"
                            />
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

          <div data-reveal data-reveal-delay="1" className="space-y-10">
            <div>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
                Education
              </h3>
              <div className="edge-gradient glow-hover mt-5 rounded-[3px] border border-line bg-bg p-6">
                {education.map((item) => (
                  <div key={item.institution}>
                    <p className="font-serif text-[28px] leading-tight text-ink">
                      {item.institution}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-[1.7] text-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
                Certification
              </h3>
              <div className="edge-gradient glow-hover mt-5 rounded-[3px] border border-line bg-bg p-6">
                {certifications.map((cert) => (
                  <div key={cert.name}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-serif text-[30px] leading-none text-ink">{cert.name}</p>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        {cert.year}
                      </span>
                    </div>
                    <p className="mt-2 text-[14.5px] text-ink/85">{cert.issuer}</p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{cert.note}</p>
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-[13px] text-ink underline decoration-line underline-offset-4 transition hover:text-accent hover:decoration-accent/60"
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
      </div>
    </section>
  );
}
