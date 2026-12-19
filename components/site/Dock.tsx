"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import {
  IconGitHub,
  IconLayers,
  IconLinkedIn,
  IconMail,
  IconMedium,
} from "@/components/ui/icons";

/**
 * A quiet rail of icons beside the text column, never over it, and a bottom
 * strip on phones. Sections first, then the places he exists elsewhere.
 */
const sections = [
  { key: "work", label: "Work", href: "/#work", Icon: IconLayers },
  { key: "contact", label: "Contact", href: "/#contact", Icon: IconMail },
];

const socials = [
  { key: "github", label: "GitHub", href: "https://github.com/Hassan5737", Icon: IconGitHub },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: profile.socials.find((social) => social.key === "linkedin")?.href ?? "#",
    Icon: IconLinkedIn,
  },
  {
    key: "medium",
    label: "Medium",
    href: profile.socials.find((social) => social.key === "medium")?.href ?? "#",
    Icon: IconMedium,
  },
];

export function Dock() {
  const [tucked, setTucked] = useState(true);
  const [active, setActive] = useState("");

  // On phones the strip sits at the bottom of the screen, so it steps out of
  // the way while the reader scrolls down and comes back when they scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const atEnd = y + window.innerHeight > document.body.scrollHeight - 160;
      if (atEnd) setTucked(false);
      else if (y > last + 4) setTucked(true);
      else if (y < last - 4) setTucked(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Quiet scroll spy: the section you are reading is the one lit up.
  useEffect(() => {
    const targets = sections
      .map((section) => document.getElementById(section.key))
      .filter((element): element is HTMLElement => Boolean(element));
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav
        aria-label="Sections and links"
        className="dock-glass dock-rail fixed top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-0.5 p-1.5 xl:flex"
      >
        {sections.map(({ key, label, href, Icon }) => (
          <Link
            key={key}
            href={href}
            aria-label={label}
            aria-current={active === key ? "true" : undefined}
            className={`dock-item ${active === key ? "dock-item-active" : ""}`}
          >
            <Icon className="h-[18px] w-[18px]" />
          </Link>
        ))}
        <span aria-hidden className="block h-2 w-full" />
        {socials.map(({ key, label, href, Icon }) => (
          <a
            key={key}
            href={href}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
            className="dock-item"
          >
            <Icon className="h-[18px] w-[18px]" />
          </a>
        ))}
        <span aria-hidden className="block h-2 w-full" />
        <ThemeToggle className="dock-item" />
      </nav>

      <div
        className={`fixed bottom-[18px] left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 transition-transform duration-300 xl:hidden ${
          tucked ? "translate-y-[180%]" : "translate-y-0"
        }`}
      >
        <nav aria-label="Sections and links" className="dock-glass flex items-center gap-0.5 p-1">
          {sections.map(({ key, label, href, Icon }) => (
            <Link
              key={key}
              href={href}
              aria-label={label}
              aria-current={active === key ? "true" : undefined}
              className={`dock-item ${active === key ? "dock-item-active" : ""}`}
            >
              <Icon className="h-[18px] w-[18px]" />
            </Link>
          ))}
          {socials.map(({ key, label, href, Icon }) => (
            <a
              key={key}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="dock-item"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
        </nav>
        <ThemeToggle className="dock-glass dock-round" />
      </div>
    </>
  );
}
