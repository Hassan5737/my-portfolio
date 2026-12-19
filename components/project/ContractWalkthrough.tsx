"use client";

import { useEffect, useRef, useState } from "react";
import { contractSources } from "@/data/source";
import type { CaseStudy } from "@/data/projects";

/**
 * The contract's own state, moving as the reader scrolls: the real function
 * that fires, the lines it lives on in the repository, and the fields it
 * writes. Amounts are illustrative; the functions, line numbers, events and
 * test counts are read from the deployed repository snapshot.
 */
interface Step {
  fn: string;
  caption: string;
  status: string;
  fields: [string, string][];
  event: string;
}

const scripts: Record<string, { subject: string; steps: Step[] }> = {
  crowdfunding: {
    subject: "Campaign 1 · 20,000 HSN goal · 30-day window",
    steps: [
      {
        fn: "launch",
        caption: "The creator opens a campaign and the contract stores the terms.",
        status: "Open",
        fields: [
          ["Goal", "20,000 HSN"],
          ["Pledged", "0 HSN"],
          ["Deadline", "30 days out"],
          ["Claimed", "false"],
        ],
        event: "Launch(1, creator, 20000e18, startAt, endAt)",
      },
      {
        fn: "pledge",
        caption: "A backer pledges. The tokens move into the contract, not to the creator.",
        status: "Open",
        fields: [
          ["Goal", "20,000 HSN"],
          ["Pledged", "6,000 HSN"],
          ["Backers", "1"],
          ["Contract holds", "6,000 HSN"],
        ],
        event: "Pledge(1, backer, 6000e18)",
      },
      {
        fn: "pledge",
        caption: "More pledges. The campaign is still short of its goal, so nothing can be claimed.",
        status: "Open",
        fields: [
          ["Goal", "20,000 HSN"],
          ["Pledged", "15,000 HSN"],
          ["Backers", "3"],
          ["Contract holds", "15,000 HSN"],
        ],
        event: "Pledge(1, backer, 5000e18)",
      },
      {
        fn: "pledge",
        caption: "The goal is crossed. The deadline still has to pass before any money moves.",
        status: "Funded",
        fields: [
          ["Goal", "20,000 HSN"],
          ["Pledged", "22,000 HSN"],
          ["Backers", "4"],
          ["Contract holds", "22,000 HSN"],
        ],
        event: "Pledge(1, backer, 7000e18)",
      },
      {
        fn: "claim",
        caption: "After the deadline, the creator claims once. The flag makes a second claim impossible.",
        status: "Claimed",
        fields: [
          ["Pledged", "22,000 HSN"],
          ["Claimed", "true"],
          ["Contract holds", "0 HSN"],
          ["Creator received", "22,000 HSN"],
        ],
        event: "Claim(1)",
      },
    ],
  },
  "three-key-vault": {
    subject: "Escrow · buyer, seller, arbiter · 1.0 ETH held",
    steps: [
      {
        fn: "approveByBuyer",
        caption: "The buyer confirms delivery. One approval is not enough to move the funds.",
        status: "Buyer approved",
        fields: [
          ["Held", "1.0 ETH"],
          ["Buyer approved", "true"],
          ["Seller approved", "false"],
          ["Dispute", "none"],
        ],
        event: "Approved(buyer)",
      },
      {
        fn: "releaseIfAgreed",
        caption: "Still locked: releaseIfAgreed() needs both sides before it will send anything.",
        status: "One of two",
        fields: [
          ["Held", "1.0 ETH"],
          ["Buyer approved", "true"],
          ["Seller approved", "false"],
          ["Released", "false"],
        ],
        event: "— no release",
      },
      {
        fn: "approveBySeller",
        caption: "The seller agrees. The next call releases to the seller.",
        status: "Both approved",
        fields: [
          ["Held", "1.0 ETH"],
          ["Buyer approved", "true"],
          ["Seller approved", "true"],
          ["Released", "false"],
        ],
        event: "Approved(seller)",
      },
      {
        fn: "releaseIfAgreed",
        caption: "Both approvals present, so the escrow pays the seller and closes.",
        status: "Released",
        fields: [
          ["Held", "0 ETH"],
          ["Seller received", "1.0 ETH"],
          ["Released", "true"],
          ["Arbiter used", "no"],
        ],
        event: "Released(seller, 1.0 ETH)",
      },
      {
        fn: "resolveDispute",
        caption: "The other path: a dispute hands the decision to the arbiter, who can pay either side once.",
        status: "Resolved",
        fields: [
          ["Dispute", "raised"],
          ["Arbiter decided", "for seller"],
          ["Paid out", "1.0 ETH"],
          ["Released", "true"],
        ],
        event: "DisputeResolved(seller, 1.0 ETH)",
      },
    ],
  },
  "english-auction": {
    subject: "Auction · one NFT · seven-day clock",
    steps: [
      {
        fn: "start",
        caption: "The seller starts the clock. Bidding is only open while the window is running.",
        status: "Running",
        fields: [
          ["Item", "1 NFT in escrow"],
          ["Highest bid", "0 ETH"],
          ["Ends", "7 days out"],
          ["Ended", "false"],
        ],
        event: "Start()",
      },
      {
        fn: "bid",
        caption: "A first bid enters. The contract holds it and remembers who sent it.",
        status: "Running",
        fields: [
          ["Highest bid", "0.40 ETH"],
          ["Highest bidder", "bidder A"],
          ["Ends", "6 days out"],
          ["Ended", "false"],
        ],
        event: "Bid(bidderA, 0.40 ETH)",
      },
      {
        fn: "bid",
        caption: "A higher bid replaces the leader. The outbid amount stays claimable, not lost.",
        status: "Running",
        fields: [
          ["Highest bid", "0.75 ETH"],
          ["Highest bidder", "bidder B"],
          ["Pending withdrawals", "0.40 ETH"],
          ["Ended", "false"],
        ],
        event: "Bid(bidderB, 0.75 ETH)",
      },
      {
        fn: "withdraw",
        caption: "The outbid account pulls its own money back with a pull payment, not a push.",
        status: "Running",
        fields: [
          ["Highest bid", "0.75 ETH"],
          ["Highest bidder", "bidder B"],
          ["Pending withdrawals", "0 ETH"],
          ["Ended", "false"],
        ],
        event: "Withdraw(bidderA, 0.40 ETH)",
      },
      {
        fn: "end",
        caption: "After the clock, end() settles once: the NFT to the winner, the bid to the seller.",
        status: "Ended",
        fields: [
          ["Winner", "bidder B"],
          ["Paid", "0.75 ETH"],
          ["Seller received", "0.75 ETH"],
          ["Ended", "true"],
        ],
        event: "End(bidderB, 0.75 ETH)",
      },
    ],
  },
  "token-vesting": {
    subject: "Vesting · 100 USDC over 12 months · 3-month cliff",
    steps: [
      {
        fn: "release",
        caption: "Before the cliff nothing is releasable, whatever the calendar says.",
        status: "Cliff",
        fields: [
          ["Schedule", "100 USDC / 12 months"],
          ["Cliff", "3 months"],
          ["Vested", "0 USDC"],
          ["Released", "0 USDC"],
        ],
        event: "— releasableAmount() returns 0",
      },
      {
        fn: "releasableAmount",
        caption: "Past the cliff the schedule is linear: vested minus what has already gone out.",
        status: "Vesting",
        fields: [
          ["Vested", "25 USDC"],
          ["Released", "0 USDC"],
          ["Releasable", "25 USDC"],
          ["Cliff", "passed"],
        ],
        event: "— releasableAmount() returns 25e6",
      },
      {
        fn: "release",
        caption: "Anyone can call release(); the tokens only ever go to the beneficiary.",
        status: "Released",
        fields: [
          ["Vested", "25 USDC"],
          ["Released", "25 USDC"],
          ["Releasable", "0 USDC"],
          ["Beneficiary", "paid"],
        ],
        event: "TokensReleased(beneficiary, 25e6)",
      },
      {
        fn: "vestedAmount",
        caption: "Twelve months in, the whole schedule has vested and the contract is empty.",
        status: "Complete",
        fields: [
          ["Vested", "100 USDC"],
          ["Released", "100 USDC"],
          ["Releasable", "0 USDC"],
          ["Contract holds", "0 USDC"],
        ],
        event: "TokensReleased(beneficiary, 75e6)",
      },
    ],
  },
};

function useStepCount(sectionRef: React.RefObject<HTMLDivElement | null>, count: number) {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(travel, 1));
      const ratio = travel > 0 ? scrolled / travel : 0;
      setProgress(ratio);
      setIndex(Math.min(count - 1, Math.floor(ratio * count)));
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sectionRef, count]);

  return { index, progress };
}

export function ContractWalkthrough({ study }: { study: CaseStudy }) {
  const source = contractSources[study.slug];
  const script = scripts[study.slug];
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepCount = script?.steps.length ?? 0;
  const { index, progress } = useStepCount(sectionRef, Math.max(stepCount, 1));

  if (!source || !script) return null;

  const step = script.steps[Math.min(index, stepCount - 1)];
  const fn = source.functions.find((entry) => entry.name === step.fn);
  const start = fn ? Math.max(fn.line - 2, 1) : 1;
  const excerpt = source.lines.slice(start - 1, start + 9);
  const fileUrl = `https://github.com/${source.repo}/blob/${source.commit}/${source.path}#L${fn?.line ?? 1}`;

  return (
    <section aria-labelledby="walkthrough-title" className="scroll-mt-24 py-10 sm:py-12 lg:py-14">
      <div className="shell">
        <h2 id="walkthrough-title" className="text-[clamp(1.5rem,3vw,2rem)] font-medium tracking-[-0.02em] text-ink">
          Follow the contract as it runs.
        </h2>
        <p className="mt-3 max-w-[42em] text-[15px] leading-[1.75] text-muted">
          The same function calls that the test suite exercises, in order, with the fields they write. The code on the
          right is {source.path} at commit {source.commit.slice(0, 7)}, not a drawing of it.
        </p>
      </div>

      <div ref={sectionRef} className="relative mt-8" style={{ height: `${stepCount * 70 + 40}vh` }}>
        <div className="sticky top-0 flex min-h-[100svh] items-start pb-16 pt-24 sm:pt-28">
          <div className="shell w-full">
            <div className="grid gap-8 rounded-[20px] bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
              <div>
                <p className="text-[12px] text-faint">{script.subject}</p>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-[28px] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[32px]">
                    {step.status}
                  </span>
                  <span className="text-[12px] text-faint">
                    step {Math.min(index + 1, stepCount)} of {stepCount}
                  </span>
                </div>
                <p className="mt-3 max-w-[34em] text-[14.5px] leading-[1.7] text-muted">{step.caption}</p>

                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
                  {step.fields.map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-[12px] text-faint">{label}</dt>
                      <dd className="mt-1 text-[15px] text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-6 border-t border-line-soft pt-4 font-mono text-[11.5px] leading-relaxed text-muted">
                  {step.event}
                </p>
              </div>

              <div className="min-w-0">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[11.5px] text-faint">
                    {source.path}:{start}
                  </span>
                  <a
                    href={fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] text-muted underline decoration-line underline-offset-4 transition hover:text-ink"
                  >
                    {step.fn}() on GitHub
                  </a>
                </div>
                <pre className="mt-3 overflow-x-auto rounded-[12px] bg-raised p-4 font-mono text-[11px] leading-[1.7] text-ink">
                  <code>
                    {excerpt.map((line, offset) => {
                      const number = start + offset;
                      const active = number === fn?.line;
                      return (
                        <span key={number} className={active ? "block bg-line-soft/60" : "block"}>
                          <span className="mr-3 inline-block w-7 select-none text-right text-faint">{number}</span>
                          {line}
                        </span>
                      );
                    })}
                  </code>
                </pre>
                <p className="mt-4 text-[12px] leading-relaxed text-faint">
                  {source.testCount} test functions in {source.testPath}, counted from the repository. Amounts above are
                  illustrative; the states, fields, function names and line numbers are the contract&apos;s own.
                </p>
              </div>
            </div>

            <div className="mt-6 flex gap-1.5" aria-hidden="true">
              {script.steps.map((entry, position) => (
                <span
                  key={`${entry.fn}-${position}`}
                  className="h-[2px] flex-1 rounded-full"
                  style={{
                    background:
                      position / Math.max(stepCount - 1, 1) <= progress || position <= index
                        ? "var(--ink)"
                        : "var(--line)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SourceView({ study }: { study: CaseStudy }) {
  const source = contractSources[study.slug];
  if (!source) return null;
  const fileUrl = `https://github.com/${source.repo}/blob/${source.commit}/${source.path}`;

  return (
    <section aria-labelledby="source-title" className="scroll-mt-24 py-10 sm:py-12 lg:py-14">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="source-title" className="text-[clamp(1.5rem,3vw,2rem)] font-medium tracking-[-0.02em] text-ink">
            The contract itself.
          </h2>
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-muted underline decoration-line underline-offset-4 transition hover:text-ink"
          >
            {source.repo} · {source.commit.slice(0, 7)}
          </a>
        </div>
        <p className="mt-3 max-w-[42em] text-[15px] leading-[1.75] text-muted">
          {source.path}, all {source.lineCount} lines, as it is at that commit. No excerpting.
        </p>

        <details className="group mt-6 rounded-[16px] bg-surface shadow-[var(--shadow-soft)]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-[13.5px] text-ink">
            <span>
              Read {source.path}
              <span className="ml-2 text-[12px] text-faint">{source.lineCount} lines</span>
            </span>
            <span className="text-[12px] text-faint group-open:hidden">Open</span>
            <span className="hidden text-[12px] text-faint group-open:inline">Close</span>
          </summary>
          <pre className="max-h-[520px] overflow-auto border-t border-line-soft p-5 font-mono text-[11px] leading-[1.7] text-ink">
            <code>
              {source.lines.map((line, index) => {
                const number = index + 1;
                const fn = source.functions.find((entry) => entry.line === number);
                return (
                  <span key={number} className={fn ? "block bg-line-soft/50" : "block"}>
                    <span className="mr-3 inline-block w-8 select-none text-right text-faint">{number}</span>
                    {line}
                  </span>
                );
              })}
            </code>
          </pre>
        </details>
      </div>
    </section>
  );
}
