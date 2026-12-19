import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-8 border-t border-line-soft py-9">
      <div className="shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-[15px] font-medium text-ink">{profile.name}</p>
          <p className="mt-1 text-[12.5px] text-faint">{profile.role}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {[...profile.navLinks, { label: "Contact", href: "/#contact" }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] text-muted transition hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="font-mono text-[11px] text-faint">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
