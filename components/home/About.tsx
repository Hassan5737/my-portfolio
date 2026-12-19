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
    <section id="about" aria-labelledby="about-title" className="scroll-mt-28 py-7 sm:py-9 lg:py-11">
      <div className="shell">
        <SectionHeading
          id="about-title"
          title={
            <>
              How I work, in my own words.
            </>
          }
          intro="The contracts lead the page. Behind them sit backend engineering, systems fundamentals and a lot of C++ — the full picture is below."
        />

        <div className="mt-9 grid gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <dl className="space-y-5">
              {atAGlance.map((row) => (
                <div key={row.label}>
                  <dt className="text-[12px] text-faint">{row.label}</dt>
                  <dd className="mt-1 text-[14px] leading-[1.55] text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div>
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
              <div className="mt-4 grid gap-px overflow-hidden rounded-[16px] bg-line md:grid-cols-3">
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
