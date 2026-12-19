"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import { MobileNav } from "@/components/site/MobileNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { IconMail } from "@/components/ui/icons";

/**
 * Three separate floating pieces, nothing behind them: the menu chip on the
 * left, the portrait and name in the middle, contact and theme on the right.
 */
export function Nav() {
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex w-full max-w-[1120px] items-start justify-between gap-3">
        <div className="flex items-center">
          <MobileNav condensed={condensed} />
        </div>

        <div className="flex flex-col items-center">
          <Link
            href="/"
            aria-label={`${profile.name} — home`}
            className={`relative block overflow-hidden rounded-full bg-raised shadow-[0_14px_34px_-22px_rgba(13,13,15,0.8)] transition-all duration-300 ${
              condensed ? "h-9 w-9" : "h-12 w-12"
            }`}
          >
            <Image
              src="/images/portrait-hero.webp"
              alt=""
              fill
              sizes="48px"
              className="object-cover object-[50%_16%]"
            />
          </Link>
          <span className="mt-1.5 text-[11.5px] leading-none text-muted">{profile.name}</span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle className="chip-icon !border-0" />
          <Link href="/#contact" className="chip-glass" aria-label="Contact">
            <IconMail className="h-4 w-4 text-muted" />
            <span className="hidden sm:inline">Contact</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
