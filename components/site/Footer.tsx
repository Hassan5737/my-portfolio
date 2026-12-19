import { profile } from "@/data/profile";
import { LineMark } from "@/components/ui/BrandMark";

export function Footer() {
  return (
    <footer className="mt-8 py-9">
      <div className="shell flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="font-display text-[15px] font-medium text-ink">{profile.name.split(" ").slice(0, 2).join(" ")}</p>

        <p className="text-[12px] text-faint">© {new Date().getFullYear()} {profile.name.split(" ").slice(0, 2).join(" ")}</p>
      </div>

      <div className="mt-8 flex justify-center">
        <LineMark className="watermark h-9 w-auto" strokeWidth={0.9} />
      </div>
    </footer>
  );
}
