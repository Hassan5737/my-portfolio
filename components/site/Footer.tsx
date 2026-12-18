import Image from "next/image";
import Link from "next/link";
import { profile, type SocialKey } from "@/data/profile";
import { BerserkMark } from "@/components/ui/BerserkMark";
import {
  IconArrowUpRight,
  IconBraces,
  IconCode,
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconMedium,
} from "@/components/ui/icons";

const socialIcons: Record<SocialKey, typeof IconGitHub> = {
  github: IconGitHub,
  linkedin: IconLinkedIn,
  medium: IconMedium,
  leetcode: IconCode,
  codewars: IconBraces,
  email: IconMail,
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg">
      <BerserkMark
        placement="footer"
        className="right-[-26px] top-[52px] h-[44%] min-h-[250px] max-h-[360px] opacity-[0.08] sm:right-[3%] lg:right-[22px] lg:top-1/2 lg:h-[78%] lg:min-h-[240px] lg:max-h-[320px] lg:-translate-y-1/2"
      />
      <div className="relative mx-auto max-w-shell px-5 py-14 sm:px-8 lg:px-14">
        <div className="grid gap-10 md:grid-cols-[1.15fr_0.7fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/berserk_symbol.png"
                alt=""
                aria-hidden="true"
                width={28}
                height={56}
                className="h-9 w-auto select-none opacity-55 mix-blend-screen [filter:grayscale(1)_sepia(1)_hue-rotate(222deg)_saturate(2.6)_brightness(1.15)]"
              />
              <div>
                <p className="font-serif text-[24px] leading-none text-ink">{profile.name}</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  {profile.role}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-[28em] text-[15px] leading-relaxed text-muted">
              Solidity contracts with tests and verified source, and the Go and PostgreSQL
              backends behind them. Based in {profile.location}, open to remote and on-site work.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {[...profile.navLinks, { label: "Contact", href: "/#contact" }].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted transition hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">Connect</p>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-[15px] sm:grid-cols-2">
              {profile.socials.map((social) => {
                const Icon = socialIcons[social.key];
                const external = social.key !== "email";
                return (
                  <li key={social.key}>
                    <a
                      href={social.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group inline-flex items-center gap-2.5 text-muted transition hover:text-accent"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-faint transition group-hover:text-accent" />
                      <span>{social.label}</span>
                      {external ? (
                        <IconArrowUpRight className="h-3 w-3 text-faint" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2.5 border-t border-line pt-6 font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
