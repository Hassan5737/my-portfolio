import { profile } from "@/data/profile";
import { IconGitHub, IconLinkedIn, IconMail, IconMedium } from "@/components/ui/icons";

/**
 * The slim floating dock, built the way Anwar's own site does it: a vertical
 * strip on the left of the desktop screen, sitting beside the text column and
 * never over it, and a bottom strip on phones.
 */
const items = [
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
  { key: "email", label: "Email", href: `mailto:${profile.email}`, Icon: IconMail },
];

export function Dock() {
  return (
    <>
      <nav
        aria-label="Elsewhere"
        className="dock-glass fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1 p-1.5 xl:flex"
      >
        {items.map(({ key, label, href, Icon }) => {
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
        aria-label="Elsewhere"
        className="dock-glass fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-1 p-1.5 xl:hidden"
      >
        {items.map(({ key, label, href, Icon }) => {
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
    </>
  );
}
