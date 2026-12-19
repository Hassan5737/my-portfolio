"use client";

import { useEffect, useRef, useState } from "react";
import { contractSources } from "@/data/source";
import type { CaseStudy } from "@/data/projects";

/**
 * The contract's own state, moving as the reader scrolls: money entering the
 * contract, the status flipping, and the balance leaving again. No code, no
 * line numbers - the state is the visual. Amounts are illustrative and the
 * panel says so; the states, fields and test count come from the repository.
 */
type Unit = "" | "HSN" | "ETH" | "USDC";

interface Field {
  label: string;
  value: number;
  unit: Unit;
}

interface Step {
  status: string;
  caption: string;
  fields: Field[];
  log: string;
}

interface Script {
  subject: string;
  goal?: { value: number; unit: Unit; label: string };
  steps: Step[];
}

const scripts: Record<string, Script> = {
  crowdfunding: {
    subject: "Campaign 1 · 30-day window",
    goal: { value: 20000, unit: "HSN", label: "Goal" },
    steps: [
      {
        status: "Open",
        caption: "The creator opens a campaign. Nothing has moved yet.",
        fields: [
          { label: "Pledged", value: 0, unit: "HSN" },
          { label: "Backers", value: 0, unit: "" },
          { label: "Held by the contract", value: 0, unit: "HSN" },
          { label: "Creator received", value: 0, unit: "HSN" },
        ],
        log: "Campaign opened with a 20,000 HSN goal",
      },
      {
        status: "Open",
        caption: "A first backer pledges. The money goes to the contract, not to the creator.",
        fields: [
          { label: "Pledged", value: 6000, unit: "HSN" },
          { label: "Backers", value: 1, unit: "" },
          { label: "Held by the contract", value: 6000, unit: "HSN" },
          { label: "Creator received", value: 0, unit: "HSN" },
        ],
        log: "Backer 1 pledged 6,000 HSN",
      },
      {
        status: "Open",
        caption: "More backers join. Still short of the goal, so nothing can be claimed.",
        fields: [
          { label: "Pledged", value: 15000, unit: "HSN" },
          { label: "Backers", value: 3, unit: "" },
          { label: "Held by the contract", value: 15000, unit: "HSN" },
          { label: "Creator received", value: 0, unit: "HSN" },
        ],
        log: "Backers 2 and 3 pledged 9,000 HSN",
      },
      {
        status: "Funded",
        caption: "The goal is crossed. The deadline still has to pass before any money moves.",
        fields: [
          { label: "Pledged", value: 22000, unit: "HSN" },
          { label: "Backers", value: 4, unit: "" },
          { label: "Held by the contract", value: 22000, unit: "HSN" },
          { label: "Creator received", value: 0, unit: "HSN" },
        ],
        log: "Goal crossed with 22,000 HSN pledged",
      },
      {
        status: "Claimed",
        caption: "After the deadline the creator claims once, and the contract empties.",
        fields: [
          { label: "Pledged", value: 22000, unit: "HSN" },
          { label: "Backers", value: 4, unit: "" },
          { label: "Held by the contract", value: 0, unit: "HSN" },
          { label: "Creator received", value: 22000, unit: "HSN" },
        ],
        log: "Creator claimed 22,000 HSN",
      },
    ],
  },
  "three-key-vault": {
    subject: "Escrow · buyer, seller and arbiter",
    goal: { value: 1, unit: "ETH", label: "Held" },
    steps: [
      {
        status: "Locked",
        caption: "The buyer's money sits in the contract. Neither side can move it alone.",
        fields: [
          { label: "Held by the contract", value: 1, unit: "ETH" },
          { label: "Buyer approved", value: 0, unit: "" },
          { label: "Seller approved", value: 0, unit: "" },
          { label: "Paid out", value: 0, unit: "ETH" },
        ],
        log: "Buyer funded the escrow with 1.0 ETH",
      },
      {
        status: "One of two",
        caption: "The buyer confirms delivery. One approval is not enough.",
        fields: [
          { label: "Held by the contract", value: 1, unit: "ETH" },
          { label: "Buyer approved", value: 1, unit: "" },
          { label: "Seller approved", value: 0, unit: "" },
          { label: "Paid out", value: 0, unit: "ETH" },
        ],
        log: "Buyer approved",
      },
      {
        status: "One of two",
        caption: "The seller agrees. Both sides are in, so the next step releases the funds.",
        fields: [
          { label: "Held by the contract", value: 1, unit: "ETH" },
          { label: "Buyer approved", value: 1, unit: "" },
          { label: "Seller approved", value: 1, unit: "" },
          { label: "Paid out", value: 0, unit: "ETH" },
        ],
        log: "Seller approved",
      },
      {
        status: "Released",
        caption: "Two approvals, one payout. The escrow closes and the contract holds nothing.",
        fields: [
          { label: "Held by the contract", value: 0, unit: "ETH" },
          { label: "Buyer approved", value: 1, unit: "" },
          { label: "Seller approved", value: 1, unit: "" },
          { label: "Paid out", value: 1, unit: "ETH" },
        ],
        log: "Released 1.0 ETH to the seller",
      },
      {
        status: "Disputed",
        caption: "The other path: a dispute hands the decision to the arbiter, who pays one side, once.",
        fields: [
          { label: "Held by the contract", value: 0, unit: "ETH" },
          { label: "Buyer approved", value: 0, unit: "" },
          { label: "Seller approved", value: 1, unit: "" },
          { label: "Paid out", value: 1, unit: "ETH" },
        ],
        log: "Arbiter resolved a dispute for the seller",
      },
    ],
  },
  "english-auction": {
    subject: "Auction · one NFT · seven-day clock",
    goal: { value: 0.75, unit: "ETH", label: "Highest bid" },
    steps: [
      {
        status: "Running",
        caption: "The seller starts the clock with the NFT already in the contract.",
        fields: [
          { label: "Highest bid", value: 0, unit: "ETH" },
          { label: "Bidders", value: 0, unit: "" },
          { label: "Held by the contract", value: 0, unit: "ETH" },
          { label: "Owed back to bidders", value: 0, unit: "ETH" },
        ],
        log: "Auction started, seven days on the clock",
      },
      {
        status: "Running",
        caption: "A first bid enters and the contract holds it.",
        fields: [
          { label: "Highest bid", value: 0.4, unit: "ETH" },
          { label: "Bidders", value: 1, unit: "" },
          { label: "Held by the contract", value: 0.4, unit: "ETH" },
          { label: "Owed back to bidders", value: 0, unit: "ETH" },
        ],
        log: "Bidder 1 bid 0.40 ETH",
      },
      {
        status: "Running",
        caption: "A higher bid takes the lead. The outbid money stays claimable, never lost.",
        fields: [
          { label: "Highest bid", value: 0.75, unit: "ETH" },
          { label: "Bidders", value: 2, unit: "" },
          { label: "Held by the contract", value: 1.15, unit: "ETH" },
          { label: "Owed back to bidders", value: 0.4, unit: "ETH" },
        ],
        log: "Bidder 2 bid 0.75 ETH",
      },
      {
        status: "Running",
        caption: "The outbid account pulls its own money back. The contract owes nothing.",
        fields: [
          { label: "Highest bid", value: 0.75, unit: "ETH" },
          { label: "Bidders", value: 2, unit: "" },
          { label: "Held by the contract", value: 0.75, unit: "ETH" },
          { label: "Owed back to bidders", value: 0, unit: "ETH" },
        ],
        log: "Bidder 1 withdrew 0.40 ETH",
      },
      {
        status: "Ended",
        caption: "The clock runs out. The NFT goes to the winner, the bid to the seller, once.",
        fields: [
          { label: "Highest bid", value: 0.75, unit: "ETH" },
          { label: "Bidders", value: 2, unit: "" },
          { label: "Held by the contract", value: 0, unit: "ETH" },
          { label: "Owed back to bidders", value: 0, unit: "ETH" },
        ],
        log: "Winner took the NFT, seller received 0.75 ETH",
      },
    ],
  },
  "token-vesting": {
    subject: "Vesting · 12 months · 3-month cliff",
    goal: { value: 100, unit: "USDC", label: "Schedule" },
    steps: [
      {
        status: "Cliff",
        caption: "Before the cliff nothing is releasable, whatever the calendar says.",
        fields: [
          { label: "Vested", value: 0, unit: "USDC" },
          { label: "Released", value: 0, unit: "USDC" },
          { label: "Releasable now", value: 0, unit: "USDC" },
          { label: "Held by the contract", value: 100, unit: "USDC" },
        ],
        log: "Schedule funded with 100 USDC",
      },
      {
        status: "Vesting",
        caption: "Past the cliff the schedule is linear, and anything unreleased is claimable.",
        fields: [
          { label: "Vested", value: 25, unit: "USDC" },
          { label: "Released", value: 0, unit: "USDC" },
          { label: "Releasable now", value: 25, unit: "USDC" },
          { label: "Held by the contract", value: 100, unit: "USDC" },
        ],
        log: "Three months passed, 25 USDC vested",
      },
      {
        status: "Released",
        caption: "A release sends exactly what has vested to the beneficiary, and no more.",
        fields: [
          { label: "Vested", value: 25, unit: "USDC" },
          { label: "Released", value: 25, unit: "USDC" },
          { label: "Releasable now", value: 0, unit: "USDC" },
          { label: "Held by the contract", value: 75, unit: "USDC" },
        ],
        log: "Beneficiary released 25 USDC",
      },
      {
        status: "Complete",
        caption: "Twelve months in, the whole schedule has vested and the contract is empty.",
        fields: [
          { label: "Vested", value: 100, unit: "USDC" },
          { label: "Released", value: 100, unit: "USDC" },
          { label: "Releasable now", value: 0, unit: "USDC" },
          { label: "Held by the contract", value: 0, unit: "USDC" },
        ],
        log: "Beneficiary released the final 75 USDC",
      },
    ],
  },
};

const decimals: Record<Unit, number> = { "": 0, HSN: 0, ETH: 2, USDC: 0 };

function format(value: number, unit: Unit) {
  const digits = decimals[unit];
  const text = value.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return unit ? `${text} ${unit}` : text;
}

function useScrollProgress(sectionRef: React.RefObject<HTMLDivElement | null>, count: number) {
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(travel, 1));
      setRatio(travel > 0 ? scrolled / travel : 0);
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

  return ratio;
}

export function ContractWalkthrough({ study }: { study: CaseStudy }) {
  const script = scripts[study.slug];
  const source = contractSources[study.slug];
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepCount = script?.steps.length ?? 1;
  const ratio = useScrollProgress(sectionRef, stepCount);

  if (!script) return null;

  const position = Math.min(ratio * (stepCount - 1), stepCount - 1);
  const index = Math.floor(position);
  const blend = position - index;
  const current = script.steps[index];
  const next = script.steps[Math.min(index + 1, stepCount - 1)];
  const status = blend > 0.55 && next.status !== current.status ? next.status : current.status;

  const fields = current.fields.map((field, fieldIndex) => {
    const target = next.fields[fieldIndex] ?? field;
    const value = field.value + (target.value - field.value) * blend;
    return { ...field, shown: format(value, field.unit) };
  });

  const logs = script.steps.slice(0, index + 1).map((step) => step.log);
  const goal = script.goal;
  const fill = goal
    ? Math.min(
        (current.fields[0].value + ((next.fields[0]?.value ?? 0) - current.fields[0].value) * blend) / goal.value,
        1,
      )
    : 0;

  const repoUrl = source ? `https://github.com/${source.repo}` : study.source;

  return (
    <section aria-labelledby="walkthrough-title" className="scroll-mt-24 py-7 sm:py-9 lg:py-11">
      <div className="shell">
        <h2 id="walkthrough-title" className="display text-[24px] font-semibold leading-[32px] text-ink sm:text-[20px] sm:leading-[30px]">
          How it works
        </h2>
        <p className="mt-3 max-w-[42em] text-[15px] leading-[1.75] text-muted">
          {study.name} in five moments: what enters, what the contract holds, what leaves, and who can move it.
        </p>
      </div>

      <div ref={sectionRef} className="relative mt-8" style={{ height: `${stepCount * 68 + 40}vh` }}>
        <div className="sticky top-0 flex min-h-[100svh] items-start pb-14 pt-24 sm:pt-28">
          <div className="shell w-full">
            <div className="grid gap-8 rounded-[20px] bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
              <div>
                <p className="text-[12.5px] text-faint">{script.subject}</p>

                <p className="mt-5 text-[26px] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[30px]">
                  {status}
                </p>

                <p className="mt-3 max-w-[34em] text-[14.5px] leading-[1.7] text-muted">{current.caption}</p>

                {goal ? (
                  <div className="mt-7">
                    <div className="flex items-baseline justify-between text-[12.5px] text-faint">
                      <span>{goal.label}</span>
                      <span>{format(goal.value, goal.unit)}</span>
                    </div>
                    <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-raised">
                      <div
                        className="h-full rounded-full bg-ink transition-[width] duration-200 ease-out"
                        style={{ width: `${Math.max(fill * 100, 0)}%` }}
                      />
                    </div>
                  </div>
                ) : null}

                <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
                  {fields.map((field) => (
                    <div key={field.label}>
                      <dt className="text-[12px] text-faint">{field.label}</dt>
                      <dd className="mt-1 text-[17px] tabular-nums text-ink">{field.shown}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="min-w-0 lg:pl-10">
                <p className="text-[12px] text-faint">What has happened</p>
                <ol className="mt-4 space-y-3">
                  {logs.map((line, lineIndex) => (
                    <li
                      key={line}
                      className="text-[14px] leading-[1.6] text-ink transition-opacity duration-300"
                      style={{ opacity: lineIndex === logs.length - 1 ? 1 : 0.55 }}
                    >
                      {line}
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-[12px] leading-relaxed text-faint">
                  {source
                    ? `${source.testCount} tests cover these paths. Amounts are illustrative; the states and fields are the contract's own.`
                    : "Amounts are illustrative."}{" "}
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-line underline-offset-4 transition hover:text-muted"
                  >
                    The contract on GitHub
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="mt-6 flex gap-1.5" aria-hidden="true">
              {script.steps.map((step, stepIndex) => (
                <span
                  key={`${step.status}-${stepIndex}`}
                  className="h-[2px] flex-1 rounded-full transition-colors duration-300"
                  style={{ background: stepIndex <= position + 0.001 ? "var(--ink)" : "var(--line)" }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
