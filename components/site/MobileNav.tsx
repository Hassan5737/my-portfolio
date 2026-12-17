"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { IconClose, IconMenu } from "@/components/ui/icons";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const handlePointer = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (containerRef.current?.contains(target)) return;
      if (target?.closest?.("#mobile-nav")) return;
      setOpen(false);
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handlePointer);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handlePointer);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-line text-ink transition hover:border-accent/60 hover:text-accent"
      >
        {open ? <IconClose className="h-[18px] w-[18px]" /> : <IconMenu className="h-[18px] w-[18px]" />}
      </button>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed left-4 right-4 top-[80px] z-50 border border-line bg-surface p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:left-auto sm:right-8 sm:top-[92px] sm:w-[320px]"
        >
          <ul>
            {[...profile.navLinks, { label: "Contact", href: "/#contact" }].map((link, index) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3.5 text-[15px] text-ink transition hover:bg-raised hover:text-accent"
                >
                  <span aria-hidden="true" className="font-mono text-[10px] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
