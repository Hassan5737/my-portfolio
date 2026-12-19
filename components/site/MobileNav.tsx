"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { IconClose, IconMenu } from "@/components/ui/icons";

const links = [...profile.navLinks, { label: "Contact", href: "/#contact" }];

export function MobileNav({ condensed = false }: { condensed?: boolean }) {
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
      if (target?.closest?.("#site-menu")) return;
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
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className={`chip-glass ${condensed ? "!py-2" : "!py-2.5"}`}
      >
        {open ? <IconClose className="h-4 w-4" /> : <IconMenu className="h-4 w-4" />}
        <span className="hidden sm:inline">Menu</span>
      </button>

      {open ? (
        <nav
          id="site-menu"
          aria-label="Sections"
          className="glass-solid absolute left-0 top-[calc(100%+10px)] w-[220px] overflow-hidden rounded-[20px] p-1.5"
        >
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-[14px] px-3.5 py-2.5 text-[14px] text-ink transition hover:bg-raised"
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
