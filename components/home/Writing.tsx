import { articles } from "@/data/writing";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconArrowUpRight, IconMedium } from "@/components/ui/icons";

export function Writing() {
  return (
    <section id="writing" aria-labelledby="writing-title" className="scroll-mt-24 border-t border-line py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8 lg:px-14">
        <SectionHeading
          id="writing-title"
          label="06 — Writing"
          title={
            <>
              Notes from <em className="italic text-accent">the build.</em>
            </>
          }
          intro="What I am learning in public — smart contract patterns, how wallets actually work and the first weeks of a deeper Web3 track."
        />

        <ol data-reveal className="mt-10 border-t border-line lg:mt-12">
          {articles.map((article) => (
            <li key={article.href} className="border-b border-line">
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-1.5 py-5 sm:grid-cols-[0.2fr_0.8fr] sm:gap-8 sm:py-6"
              >
                <div>
                  <time
                    dateTime={article.dateISO}
                    className="block font-mono text-[10px] uppercase tracking-[0.14em] text-accent"
                  >
                    {article.date}
                  </time>
                  <span className="mt-1.5 hidden font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint sm:block">
                    Medium
                  </span>
                </div>
                <div>
                  <h3 className="max-w-[26em] font-serif text-[23px] leading-[1.15] text-ink transition group-hover:text-accent sm:text-[26px]">
                    {article.title}
                  </h3>
                  <p className="mt-2 max-w-[46em] text-[14px] leading-[1.68] text-muted line-clamp-2 sm:line-clamp-none">
                    {article.summary}
                  </p>
                  <span className="mt-3 hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition group-hover:text-accent sm:inline-flex">
                    Read on Medium
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ol>

        <div
          data-reveal
          className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="flex items-center gap-2.5 text-[13.5px] leading-[1.6] text-muted">
            <IconMedium className="h-4 w-4 shrink-0 text-accent" />
            <span>
              More notes land on Medium first —{" "}
              <span className="text-ink">{profile.socials[2].handle}</span>.
            </span>
          </p>
          <a
            href={profile.socials[2].href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline min-h-[44px] shrink-0 px-4 text-[10.5px]"
          >
            Follow on Medium
            <IconArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
