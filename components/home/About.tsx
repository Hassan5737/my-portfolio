import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

const atAGlance = [
  { label: "Based in", value: "Egypt" },
  { label: "Focus", value: "Blockchain & Web3, with backend engineering" },
  { label: "Core stack", value: "Solidity · Foundry · Ethereum · Go · PostgreSQL" },
  { label: "Availability", value: profile.availability.join(" · ") },
];

export function About() {
  const { lead } = profile.bio;

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-28 py-9 sm:py-11 lg:py-14">
      <div className="shell">
        <SectionHeading
          id="about-title"
          title="About"
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-[0.64fr_0.36fr] lg:gap-14">
          <p className="max-w-[36em] text-[16px] leading-[1.72] text-ink sm:text-[17px]">
            {lead[0]?.split(". ")[0]}.
          </p>

          <dl className="space-y-5">
            {atAGlance.map((row) => (
              <div key={row.label}>
                <dt className="text-[12px] text-faint">{row.label}</dt>
                <dd className="mt-1 text-[14px] leading-[1.55] text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
