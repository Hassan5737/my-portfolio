import Link from "next/link";
import { IconArrowRight } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section>
      <div className="shell flex min-h-[70vh] flex-col justify-center py-20 pt-16">
        <p className="label">Error 404</p>
        <h1 className="display mt-4 max-w-[14em] text-[36px] leading-[1.06] sm:text-[48px]">
          This page isn&rsquo;t in the <span className="serif-accent">ledger.</span>
        </h1>
        <p className="mt-5 max-w-[34em] text-[15.5px] leading-[1.75] text-muted">
          The address may have changed, or the page never existed. The featured contracts, case
          studies and contact details are all on the home page.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/" className="btn-primary">
            Back to the home page
            <IconArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/#work" className="btn-quiet">
            View the work
          </Link>
        </div>
      </div>
    </section>
  );
}
