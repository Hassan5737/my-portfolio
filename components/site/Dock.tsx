"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { IconGitHub, IconLinkedIn, IconMail, IconMedium } from "@/components/ui/icons";

/**
 * The slim floating dock, built the way Anwar's own site does it: a rail
 * beside the text column, never over it, and a bottom strip on phones.
 * Navigation lives here now that the header carries the profile instead.
 */
const sections = profile.navLinks;
const sectionsWithContact = [...profile.navLinks, { label: "Contact", href: "/#contact" }];

const socials = [
  { key: "github", label: "GitHub", href: "https://github.com/Hassan5737", Icon: IconGitHub, phone: true },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: profile.socials.find((social) => social.key === "linkedin")?.href ?? "#",
    Icon: IconLinkedIn,
    phone: true,
  },
  {
    key: "medium",
    label: "Medium",
    href: profile.socials.find((social) => social.key === "medium")?.href ?? "#",
    Icon: IconMedium,
    phone: false,
  },
  { key: "email", label: "Email", href: `mailto:${profile.email}`, Icon: IconMail, phone: false },
];

export function Dock() {
  const [tucked, setTucked] = useState(false);

  // On phones the strip sits at the bottom of the screen, so it steps out of
  // the way while the reader scrolls down and comes back when they scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const atEnd = y + window.innerHeight > document.body.scrollHeight - 160;
      if (atEnd) setTucked(false);
      else if (y > 80 && y > last + 4) setTucked(true);
      else if (y < last - 4) setTucked(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        aria-label="Sections and links"
        className="dock-glass dock-rail fixed top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-0.5 p-1.5 xl:flex"
      >
        {sectionsWithContact.map((link) => (
          <Link key={link.href} href={link.href} className="dock-link">
            {link.label}
          </Link>
        ))}
        <span aria-hidden className="block h-2 w-full" />
        {socials.map(({ key, label, href, Icon }) => {
          const external = !href.startsWith("mailto:");
          return (
            <a
              key={key}
              href={href}
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="dock-item"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          );
        })}
      </nav>

      <nav
        aria-label="Sections and links"
        className={`dock-glass fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-0.5 p-1.5 transition-transform duration-300 xl:hidden ${
          tucked ? "translate-y-[150%]" : "translate-y-0"
        }`}
      >
        {sections.map((link) => (
          <Link key={link.href} href={link.href} className="dock-link">
            {link.label}
          </Link>
        ))}
        <span aria-hidden className="mx-1 block h-4 w-1" />
        {socials
          .filter((social) => social.phone)
          .map(({ key, label, href, Icon }) => (
            <a
              key={key}
              href={href}
              aria-label={label}
              {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="dock-item"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
      </nav>
    </>
  );
}
