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
    <header className="sticky top-0 z-50 pt-5">
      <div className="shell flex items-start justify-between gap-3">
        <div className="flex items-center">
          <MobileNav condensed={condensed} />
        </div>

        <div className="flex items-center">
          <Link
            href="/"
            aria-label={`${profile.name} — home`}
            className="flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-3.5 transition-all duration-300"
            style={{
              background: "color-mix(in srgb, var(--surface) 94%, transparent)",
              backdropFilter: "blur(18px) saturate(140%)",
              WebkitBackdropFilter: "blur(18px) saturate(140%)",
              boxShadow: "0 12px 30px -26px rgba(13, 13, 15, 0.7)",
            }}
          >
            <span
              className={`relative block overflow-hidden rounded-full bg-raised transition-all duration-300 ${
                condensed ? "h-8 w-8" : "h-11 w-11"
              }`}
            >
              <Image
                src="/images/portrait-hero.webp"
                alt=""
                fill
                sizes="44px"
                className="object-cover object-[50%_16%]"
              />
            </span>
            <span className="whitespace-nowrap text-[12.5px] leading-none text-ink">
              {profile.name.split(" ").slice(0, 2).join(" ")}
            </span>
          </Link>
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
