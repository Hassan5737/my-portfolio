import Link from "next/link";
import { IconArrowRight } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-ledger pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex min-h-[68vh] max-w-shell flex-col justify-center px-5 py-24 sm:px-8 lg:px-14">
        <p className="eyebrow">Error 404</p>
        <p
          aria-hidden="true"
          className="mt-6 font-serif text-[120px] leading-[0.8] tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_rgba(227,168,87,0.55)] sm:text-[180px]"
        >
          404
        </p>
        <h1 className="mt-8 max-w-[14em] font-serif text-[40px] leading-[1.02] sm:text-[54px]">
          This page isn&rsquo;t in the ledger.
        </h1>
        <p className="mt-5 max-w-[34em] text-[16px] leading-[1.8] text-muted">
          The address may have changed, or the page never existed. The featured contracts, case
          studies and contact details are all on the home page.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link href="/" className="btn-accent min-h-[52px] px-6 text-[12px] tracking-[0.16em]">
            Back to the home page
            <IconArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/#work" className="btn-quiet">
            View my work
          </Link>
        </div>
      </div>
    </section>
  );
}
