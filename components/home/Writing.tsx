import { articles } from "@/data/writing";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconArrowUpRight, IconMedium } from "@/components/ui/icons";

export function Writing() {
  return (
    <section id="writing" aria-labelledby="writing-title" className="scroll-mt-28 py-14 sm:py-16 lg:py-20">
      <div className="shell">
        <SectionHeading
          id="writing-title"
          label="Writing"
          title={
            <>
              Notes from <span className="serif-accent">the build.</span>
            </>
          }
          intro="What I am learning in public — smart contract patterns, how wallets actually work and the first weeks of a deeper Web3 track."
        />

        <ol data-reveal className="mt-11">
          {articles.map((article) => (
            <li key={article.href} className="border-t border-line-soft last:border-b">
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-2 py-5 sm:grid-cols-[0.18fr_0.82fr] sm:gap-8 sm:py-6"
              >
                <div>
                  <time dateTime={article.dateISO} className="block font-mono text-[11px] text-faint">
                    {article.date}
                  </time>
                </div>
                <div>
                  <h3 className="max-w-[26em] text-[17px] font-medium leading-snug text-ink transition group-hover:text-accent sm:text-[19px]">
                    {article.title}
                  </h3>
                  <p className="mt-2 max-w-[46em] text-[14px] leading-[1.7] text-muted">
                    {article.summary}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-muted transition group-hover:text-accent">
                    Read on Medium
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2.5 text-[13.5px] leading-[1.6] text-muted">
            <IconMedium className="h-4 w-4 shrink-0 text-accent" />
            <span>
              More notes land on Medium first — <span className="text-ink">{profile.socials[2].handle}</span>.
            </span>
          </p>
          <a
            href={profile.socials[2].href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass h-11 shrink-0 px-4 text-[13.5px]"
          >
            Follow on Medium
            <IconArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
