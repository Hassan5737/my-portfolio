import Image from "next/image";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

const atAGlance = [
  { label: "Based in", value: "Egypt" },
  { label: "Focus", value: "Blockchain & Web3, with backend engineering" },
  { label: "Core stack", value: "Solidity · Foundry · Ethereum · Go · PostgreSQL" },
  { label: "Availability", value: profile.availability.join(" · ") },
  { label: "Education", value: "Zagazig University — Faculty of Education, STEM Department" },
  { label: "Certification", value: "CS50x, Harvard University — 2025" },
];

export function About() {
  const { lead, skillGroups, closing } = profile.bio;

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-shell px-5 sm:px-8 lg:px-14">
        <SectionHeading
          id="about-title"
          label="03 — About"
          title={
            <>
              How I work, in <em className="italic text-accent">my own words.</em>
            </>
          }
          intro="The contracts lead the page. Behind them sit backend engineering, systems fundamentals and a lot of C++ — the full picture is below."
        />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[0.36fr_0.64fr] lg:gap-16 xl:gap-20">
          <aside data-reveal className="lg:sticky lg:top-28 lg:self-start">
            <figure>
              <div className="relative overflow-hidden rounded-[3px] border border-line bg-surface p-2.5">
                <div className="relative aspect-[3/2] overflow-hidden bg-raised">
                  <Image
                    src="/images/portrait-alt.webp"
                    alt="Hassan Ahmed Hassan in a white T-shirt, smiling and giving a thumbs up in an auditorium."
                    width={960}
                    height={640}
                    sizes="(min-width: 1024px) 400px, 92vw"
                    className="h-full w-full object-cover saturate-[0.88]"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
                <span>
                  Fig. 02 — <span className="text-muted">off the clock</span>
                </span>
                <span>{profile.location}</span>
              </figcaption>
            </figure>

            <dl className="mt-8 border-t border-line">
              {atAGlance.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[92px_1fr] gap-4 border-b border-line-soft py-3.5"
                >
                  <dt className="font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.14em] text-faint">
                    {row.label}
                  </dt>
                  <dd className="text-[14px] leading-[1.6] text-ink/90">{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div data-reveal data-reveal-delay="1">
            <div className="space-y-5">
              {lead.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className={
                    index === 0
                      ? "font-serif text-[26px] leading-[1.3] text-ink sm:text-[31px] sm:leading-[1.28]"
                      : "max-w-[44em] text-[16.5px] leading-[1.8] text-muted"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 border-t border-line pt-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent">
                Skills, grouped
              </p>
              <div className="mt-6 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
                {skillGroups.map((group, index) => (
                  <div
                    key={group.title}
                    className="bg-bg p-6 transition-colors duration-300 hover:bg-surface sm:p-7"
                  >
                    <span className="font-serif text-[30px] leading-none text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 font-serif text-[25px] leading-tight text-ink">
                      {group.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.75] text-muted">{group.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 space-y-5 border-t border-line pt-8">
              {closing.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="max-w-[44em] text-[16.5px] leading-[1.8] text-ink/85">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
