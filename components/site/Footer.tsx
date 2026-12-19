import { LineMark } from "@/components/ui/BrandMark";

/**
 * Nothing but the mark: the name and the copyright row are gone, so the page
 * ends on the contact links and then the watermark, quietly, under them.
 */
export function Footer() {
  return (
    <footer className="pb-10 pt-6">
      <div className="flex justify-center">
        <LineMark className="watermark h-9 w-auto" strokeWidth={0.9} />
      </div>
    </footer>
  );
}
