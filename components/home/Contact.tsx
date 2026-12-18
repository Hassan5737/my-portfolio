import Image from "next/image";
import { hireEmailHref, profile, type SocialKey } from "@/data/profile";
import { HireMeButton } from "@/components/site/HireMe";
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

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-24 overflow-hidden border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="bg-ledger pointer-events-none absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-72 -left-40 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(140,123,255,0.16),rgba(110,139,255,0.05)_45%,transparent_68%)]"
      />
      <BerserkMark
        placement="contact"
        className="right-[-26px] top-[64px] h-[42vh] min-h-[260px] max-h-[400px] opacity-[0.10] sm:right-[6%] lg:left-[57%] lg:right-auto lg:top-1/2 lg:h-[64%] lg:min-h-[360px] lg:max-h-[540px] lg:-translate-x-1/2 lg:-translate-y-1/2"
      />

      <div className="relative mx-auto max-w-shell px-5 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 xl:gap-24">
          <div data-reveal>
            <p className="eyebrow">07 — Contact</p>
            <h2
              id="contact-title"
              className="mt-5 max-w-[9em] font-serif text-[46px] leading-[0.98] tracking-[-0.012em] sm:text-[62px] lg:text-[74px]"
            >
              Let&rsquo;s build something <em className="italic text-accent">reliable.</em>
            </h2>
            <p className="mt-6 max-w-[34em] text-[17px] leading-[1.75] text-muted">
              Open to any opportunity &mdash; full-time or freelance, remote or on-site in Egypt or
              abroad, and ready to relocate. If you have a role, a contract to review or a backend
              to build, my inbox is open.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <HireMeButton variant="inline" className="w-full sm:w-auto" />
              <a href={hireEmailHref("Project inquiry — via portfolio")} className="btn-quiet w-fit">
                <IconMail className="h-4 w-4 text-accent" />
                {profile.email}
              </a>
            </div>

            <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
              {profile.socials.map((social) => {
                const Icon = socialIcons[social.key];
                const external = social.key !== "email";
                return (
                  <li key={social.key} className="bg-bg/90">
                    <a
                      href={social.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-3 px-4 py-4 transition hover:bg-raised"
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0 text-faint transition group-hover:text-accent" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[14px] leading-tight text-ink">
                          {social.label}
                        </span>
                        <span
                          className={`mt-1 block font-mono text-[9.5px] leading-[1.5] tracking-[0.04em] text-faint ${
                            social.key === "email" ? "break-all" : "break-words"
                          }`}
                        >
                          {social.handle}
                        </span>
                      </span>
                      {external ? (
                        <IconArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint transition group-hover:text-accent" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <figure
            data-reveal
            data-reveal-delay="1"
            className="relative mx-auto w-full max-w-[430px] lg:justify-self-end"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-12 -top-12 hidden select-none font-serif text-[170px] leading-none text-transparent [-webkit-text-stroke:1px_rgba(241,239,255,0.10)] sm:block"
            >
              07
            </span>
            <div className="edge-gradient relative border border-line bg-surface/60 p-3 sm:p-3.5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px h-6 w-6 border-b border-r border-accent"
              />
              <div className="relative aspect-[5/6] overflow-hidden bg-raised">
                <Image
                  src="/images/portrait-sea.webp"
                  alt="Hassan Ahmed Hassan by the sea, wearing a black jacket and glasses."
                  width={900}
                  height={864}
                  sizes="(min-width: 1024px) 430px, 88vw"
                  className="h-full w-full object-cover object-[50%_35%] saturate-[0.85] contrast-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,6,13,0.04)_0%,rgba(7,6,13,0)_45%,rgba(7,6,13,0.68)_100%)]"
                />
                <p className="absolute inset-x-5 bottom-5 z-10 font-serif text-[21px] leading-tight text-ink [text-shadow:0_2px_18px_rgba(0,0,0,0.65)]">
                  {profile.name}
                  <small className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                    {profile.role}
                  </small>
                </p>
              </div>
            </div>
            <figcaption className="mt-3.5 flex justify-between gap-4 font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
              <span>
                Fig. 03 — <span className="text-muted">between builds</span>
              </span>
              <span>{profile.location}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
