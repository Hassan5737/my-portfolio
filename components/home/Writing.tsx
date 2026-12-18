import { articles } from "@/data/writing";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconArrowUpRight, IconMedium } from "@/components/ui/icons";

export function Writing() {
  return (
    <section id="writing" aria-labelledby="writing-title" className="scroll-mt-24 border-t border-line py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-shell px-5 sm:px-8 lg:px-14">
        <SectionHeading
          id="writing-title"
          label="06 — Writing"
          title={
            <>
              Notes from <em className="italic text-accent">the build.</em>
            </>
          }
          intro="I write about what I am learning in public — smart contract patterns, how wallets actually work and the first weeks of a deeper Web3 track."
        />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[0.72fr_0.28fr] lg:gap-16">
          <ol data-reveal className="border-t border-line">
            {articles.map((article) => (
              <li key={article.href} className="border-b border-line">
                <a
                  href={article.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-3 py-7 sm:grid-cols-[0.2fr_0.8fr] sm:gap-8"
                >
                  <div>
                    <time
                      dateTime={article.dateISO}
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-accent"
                    >
                      {article.date}
                    </time>
                    <span className="mt-2 hidden font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint sm:block">
                      Medium
                    </span>
                  </div>
                  <div>
                    <h3 className="max-w-[26em] font-serif text-[26px] leading-[1.14] text-ink transition group-hover:text-accent sm:text-[30px]">
                      {article.title}
                    </h3>
                    <p className="mt-3 max-w-[46em] text-[14.5px] leading-[1.75] text-muted">
                      {article.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition group-hover:text-accent">
                      Read on Medium
                      <IconArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ol>

          <aside
            data-reveal
            data-reveal-delay="1"
            className="edge-gradient glow-hover h-fit rounded-[3px] border border-line bg-surface/50 p-6 lg:sticky lg:top-28"
          >
            <IconMedium className="h-6 w-6 text-accent" />
            <p className="mt-5 font-serif text-[26px] leading-[1.15] text-ink">
              More notes land on Medium first.
            </p>
            <p className="mt-3 text-[14px] leading-[1.75] text-muted">
              Essays and learning logs are published on my Medium profile under{" "}
              <span className="text-ink">{profile.socials[2].handle}</span>.
            </p>
            <a
              href={profile.socials[2].href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-6 min-h-[46px] w-full px-4 text-[11px]"
            >
              Follow on Medium
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
