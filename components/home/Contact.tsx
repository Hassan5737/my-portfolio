import Image from "next/image";
import { hireEmailHref, profile, type SocialKey } from "@/data/profile";
import { HireMeButton } from "@/components/site/HireMe";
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

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-28 py-14 sm:py-16 lg:py-20">
      <div className="shell">
        <div
          data-reveal
          className="grid items-center gap-10 rounded-[28px] border border-line bg-surface p-7 sm:p-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:p-12"
        >
          <div className="min-w-0">
            <p className="label">Contact</p>
            <h2
              id="contact-title"
              className="display mt-4 max-w-[10em] text-[34px] leading-[1.04] sm:text-[44px] lg:text-[48px]"
            >
              Let&rsquo;s build something <span className="serif-accent">reliable.</span>
            </h2>
            <p className="mt-5 max-w-[32em] text-[15.5px] leading-[1.75] text-muted">
              Open to any opportunity &mdash; full-time or freelance, remote or on-site in Egypt or
              abroad, and ready to relocate. If you have a role, a contract to review or a backend
              to build, my inbox is open.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <HireMeButton variant="inline" />
              <a
                href={hireEmailHref("Project inquiry — via portfolio")}
                className="btn-glass group h-12 px-4 text-[13.5px]"
              >
                <IconMail className="h-4 w-4 text-muted transition group-hover:text-accent" />
                {profile.email}
              </a>
            </div>

            <ul className="mt-8 grid gap-2 sm:grid-cols-3">
              {profile.socials.map((social) => {
                const Icon = socialIcons[social.key];
                const external = social.key !== "email";
                return (
                  <li key={social.key}>
                    <a
                      href={social.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-2.5 rounded-[12px] border border-line px-3 py-2.5 transition hover:border-accent"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-muted transition group-hover:text-accent" />
                      <span className="min-w-0 flex-1 truncate text-[13.5px] text-ink">{social.label}</span>
                      {external ? (
                        <IconArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint transition group-hover:text-accent" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <figure className="relative mx-auto w-full max-w-[360px] lg:ml-auto lg:mr-0">
            <div className="overflow-hidden rounded-[22px] border border-line bg-bg p-1.5">
              <div className="relative aspect-[5/6] overflow-hidden rounded-[17px] bg-raised">
                <Image
                  src="/images/portrait-sea.webp"
                  alt="Hassan Ahmed Hassan by the sea, wearing a black jacket and glasses."
                  width={900}
                  height={864}
                  sizes="(min-width: 1024px) 360px, 88vw"
                  className="h-full w-full object-cover object-[50%_35%]"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-3 px-1 font-mono text-[11px] text-faint">
              <span>{profile.name}</span>
              <span>{profile.location}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
