"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { IconMail } from "@/components/ui/icons";
import { BrandMark } from "@/components/ui/BrandMark";

/**
 * Floating pieces, nothing behind them: the portrait and name on the left,
 * aligned to the text column, contact and theme on the right.
 */
export function Nav() {
  const [condensed, setCondensed] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setCondensed(y > 24);
      // Never sit over the text: the header steps aside while the reader
      // scrolls down, and comes back the moment they scroll up.
      if (y > 160 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y < 160) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 pt-5 transition-transform duration-300 ${
        hidden ? "-translate-y-[130%]" : "translate-y-0"
      }`}
    >
      <div className="shell flex items-start justify-between gap-3">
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
          <BrandMark className="h-[18px] w-auto shrink-0 text-muted" />
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle className="chip-icon !border-0" />
          <Link href="/#contact" className="chip-glass min-h-[40px]" aria-label="Contact">
            <IconMail className="h-4 w-4 text-muted" />
            <span className="hidden sm:inline">Contact</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
