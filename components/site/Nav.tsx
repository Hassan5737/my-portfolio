"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { HireMeButton } from "@/components/site/HireMe";
import { MobileNav } from "@/components/site/MobileNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Nav() {
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 pb-2 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`glass mx-auto flex w-full max-w-[1120px] items-center justify-between gap-3 rounded-[18px] pl-4 pr-2.5 transition-all duration-300 sm:pl-5 ${
          condensed ? "h-[58px] shadow-[0_20px_40px_-34px_rgba(21,21,15,0.9)]" : "h-[64px]"
        }`}
      >
        <Link href="/" className="group flex min-w-0 items-center gap-2.5" aria-label={`${profile.name} — home`}>
          <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-accent transition group-hover:scale-125" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-[15.5px] font-medium tracking-[-0.01em] text-ink">
              Hassan Ahmed
            </span>
            <span className="mt-1 hidden truncate font-mono text-[10.5px] text-faint sm:block">
              Blockchain &amp; backend
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          {profile.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-[10px] px-3 py-2 text-[13.5px] text-muted transition hover:bg-raised hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <MobileNav />
          <span className="hidden sm:block">
            <HireMeButton variant="nav" />
          </span>
        </div>
      </div>
    </header>
  );
}
