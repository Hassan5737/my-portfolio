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
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-accent hover:text-accent"
      >
        {open ? <IconClose className="h-[17px] w-[17px]" /> : <IconMenu className="h-[17px] w-[17px]" />}
      </button>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="glass-solid fixed left-4 right-4 top-[84px] z-50 overflow-hidden rounded-[18px] p-2 sm:left-auto sm:right-6 sm:top-[92px] sm:w-[280px]"
        >
          <ul>
            {[...profile.navLinks, { label: "Contact", href: "/#contact" }].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-[12px] px-3.5 py-3 text-[15px] text-ink transition hover:bg-raised"
                >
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
