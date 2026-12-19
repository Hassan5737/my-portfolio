import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-8 py-9">
      <div className="shell flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <p className="font-display text-[15px] font-medium text-ink">{profile.name}</p>
          <p className="mt-1 text-[12.5px] text-faint">{profile.role}</p>
        </div>

        <p className="text-[12px] text-faint">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
