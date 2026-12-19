import { hireEmailHref, profile, type SocialKey } from "@/data/profile";
import { HireMeButton } from "@/components/site/HireMe";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-28 py-9 sm:py-11 lg:py-14">
      <div className="shell">
        <SectionHeading
          id="contact-title"
          title="Contact"
          intro="Open to full-time or freelance work, remote or on-site, and ready to relocate."
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <HireMeButton variant="inline" />
              <a
                href={hireEmailHref("Project inquiry — via portfolio")}
                className="btn-glass group h-12 px-4 text-[13.5px]"
              >
                <IconMail className="h-4 w-4 text-muted transition group-hover:text-accent" />
                {profile.email}
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <ul className="grid gap-1">
              {profile.socials.map((social) => {
                const Icon = socialIcons[social.key];
                const external = social.key !== "email";
                return (
                  <li key={social.key}>
                    <a
                      href={social.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-2.5 rounded-[12px] px-1 py-2.5 transition hover:text-accent"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-muted transition group-hover:text-accent" />
                      <span className="min-w-0 flex-1 truncate text-[13.5px] text-ink transition group-hover:text-accent">{social.label}</span>
                      {external ? (
                        <IconArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint transition group-hover:text-accent" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 px-1 text-[13px] text-muted">{profile.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
