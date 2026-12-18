import Image from "next/image";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

const atAGlance = [
  { label: "Based in", value: "Egypt" },
  { label: "Focus", value: "Blockchain & Web3, with backend engineering" },
  { label: "Core stack", value: "Solidity · Foundry · Ethereum · Go · PostgreSQL" },
  { label: "Availability", value: profile.availability.join(" · ") },
];

export function About() {
  const { lead, skillGroups, closing } = profile.bio;

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 py-14 sm:py-20 lg:py-24">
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

        <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[0.36fr_0.64fr] lg:gap-16 xl:gap-20">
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

            <dl className="mt-6 border-t border-line">
              {atAGlance.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[92px_1fr] gap-4 border-b border-line-soft py-2.5"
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
            <div className="space-y-4">
              {lead.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className={
                    index === 0
                      ? "font-serif text-[25px] leading-[1.28] text-ink sm:text-[30px] sm:leading-[1.26]"
                      : "max-w-[44em] text-[16px] leading-[1.75] text-muted"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-9 border-t border-line pt-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent">
                Skills, grouped
              </p>
              <div className="mt-5 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
                {skillGroups.map((group, index) => (
                  <div
                    key={group.title}
                    className="bg-bg p-5 transition-colors duration-300 hover:bg-surface sm:p-6"
                  >
                    <span className="font-serif text-[26px] leading-none text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-serif text-[23px] leading-tight text-ink">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.7] text-muted">{group.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-4 border-t border-line pt-6">
              {closing.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="max-w-[44em] text-[16px] leading-[1.75] text-ink/85">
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
