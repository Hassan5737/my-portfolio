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
    <section id="about" aria-labelledby="about-title" className="scroll-mt-28 py-14 sm:py-16 lg:py-20">
      <div className="shell">
        <SectionHeading
          id="about-title"
          label="About"
          title={
            <>
              How I work, in <span className="serif-accent">my own words.</span>
            </>
          }
          intro="The contracts lead the page. Behind them sit backend engineering, systems fundamentals and a lot of C++ — the full picture is below."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.34fr_0.66fr] lg:gap-14">
          <aside data-reveal className="lg:sticky lg:top-28 lg:self-start">
            <figure>
              <div className="overflow-hidden rounded-[20px] border border-line bg-surface p-1.5">
                <div className="relative aspect-[3/2] overflow-hidden rounded-[15px] bg-raised">
                  <Image
                    src="/images/portrait-alt.webp"
                    alt="Hassan Ahmed Hassan in a white T-shirt, smiling and giving a thumbs up in an auditorium."
                    width={960}
                    height={640}
                    sizes="(min-width: 1024px) 380px, 92vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </figure>

            <dl className="mt-6">
              {atAGlance.map((row) => (
                <div key={row.label} className="grid grid-cols-[86px_1fr] gap-4 border-t border-line-soft py-3 last:border-b">
                  <dt className="font-mono text-[11px] leading-[1.8] text-faint">{row.label}</dt>
                  <dd className="text-[13.5px] leading-[1.6] text-ink">{row.value}</dd>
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
                      ? "text-[19px] leading-[1.6] text-ink sm:text-[21px]"
                      : "max-w-[44em] text-[15.5px] leading-[1.78] text-muted"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10">
              <p className="label">Skills, grouped</p>
              <div className="mt-4 grid gap-px overflow-hidden rounded-[16px] border border-line bg-line md:grid-cols-3">
                {skillGroups.map((group) => (
                  <div key={group.title} className="bg-surface p-5">
                    <h3 className="text-[15px] font-medium leading-snug text-ink">{group.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-[1.72] text-muted">{group.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-3">
              {closing.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="max-w-[44em] text-[15.5px] leading-[1.78] text-muted">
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
