import Link from "next/link";
import { profile } from "@/data/profile";
import { HireMeButton } from "@/components/site/HireMe";
import { MobileNav } from "@/components/site/MobileNav";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-shell items-center justify-between gap-3 px-5 sm:h-20 sm:px-8 lg:px-14">
        <Link href="/" className="flex min-w-0 items-baseline gap-3">
          <span className="rounded-[2px] border border-accent/45 px-2 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-accent">
            H.A
          </span>
          <span className="truncate font-serif text-lg text-ink sm:hidden">Hassan</span>
          <span className="hidden font-serif text-[21px] leading-none text-ink sm:inline lg:text-[22px]">
            {profile.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {profile.navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[14px] text-muted transition hover:text-ink"
            >
              <span aria-hidden="true" className="mr-1.5 font-mono text-[10px] text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <MobileNav />
          <HireMeButton variant="nav" />
        </div>
      </div>
    </header>
  );
}
