import { profile } from "@/data/profile";
import { LineMark } from "@/components/ui/BrandMark";

export function Footer() {
  return (
    <footer className="mt-8 py-9">
      <div className="shell relative flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <LineMark className="engrave h-[18px] w-auto" strokeWidth={0.9} />
        </span>
        <p className="font-display text-[15px] font-medium text-ink">{profile.name.split(" ").slice(0, 2).join(" ")}</p>

        <p className="text-[12px] text-faint">© {new Date().getFullYear()} {profile.name.split(" ").slice(0, 2).join(" ")}</p>
      </div>
    </footer>
  );
}
