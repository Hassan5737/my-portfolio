export type CaseKind = "blockchain" | "frontend";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  device: "desktop" | "mobile";
}

export interface Metric {
  value: string;
  label: string;
}

export interface ArchitectureLayer {
  label: string;
  items: string[];
}

export interface Decision {
  title: string;
  body: string;
}

export interface TestResult {
  name: string;
  result: string;
  detail: string;
}

export interface CodeExcerpt {
  file: string;
  note: string;
  code: string;
}

export interface CaseStudy {
  slug: string;
  kind: CaseKind;
  index: string;
  name: string;
  eyebrow: string;
  tagline: string;
  seoDescription: string;
  summary: string;
  problem: string[];
  solution: string[];
  role: string;
  stack: string[];
  metrics: Metric[];
  cardMetrics: Metric[];
  live?: string;
  source: string;
  address?: string;
  verified?: ProjectLink;
  sourcify?: ProjectLink;
  screenshots: Screenshot[];
  portfolio: {
    home: string;
    caption: string;
    homeAlt: string;
    homeWidth: number;
    homeHeight: number;
  };
  architecture: {
    layers: ArchitectureLayer[];
    note: string;
  };
  decisions: Decision[];
  security: string[];
  tests: TestResult[];
  testNote: string;
  limitations: string[];
  nextSteps: string[];
  excerpt: CodeExcerpt;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "crowdfunding",
    kind: "blockchain",
    index: "01",
    name: "CrowdFund",
    eyebrow: "Crowdfunding · Ethereum Sepolia",
    tagline: "Goal-based crowdfunding with settlement the contract enforces.",
    seoDescription:
      "CrowdFund case study: an ERC-20 crowdfunding dApp on Ethereum Sepolia with 55 Foundry tests, 100% coverage and verified source.",
    summary:
      "A full-stack crowdfunding dApp on Ethereum Sepolia. A creator opens a campaign with a goal and a deadline, backers pledge the HSN ERC-20 while it runs, and after the deadline the contract decides: the creator claims once, or every backer refunds their own pledge.",
    problem: [
      "On a traditional crowdfunding page, the goal, the deadline and the refund rule are platform policy. Backers trust the platform to honour them when a campaign misses its target.",
      "The exercise was to move those rules into a contract with a small, inspectable surface: one funding token per deployment, a bounded campaign window, and no path where a creator can claim tokens that were already refunded.",
    ],
    solution: [
      "CrowdFund stores each campaign as a struct with a creator, goal, pledged total, start and end timestamps and a claimed flag. Launch, cancel, pledge, unpledge, claim and refund are the only write paths.",
      "Every outflow updates state before calling the token, and refunds reduce the stored pledged total so the creator's claimable amount stays equal to what the contract still holds. A require on every token call reverts the whole transaction if the token returns false.",
      "The React frontend reads the contract directly through public Sepolia RPC, simulates every write before opening the wallet, and shows buttons as disabled with the reason when the contract rule would reject the call.",
    ],
    role: "Solo developer — Solidity contract, Foundry test suite, deployment and verification, React frontend and Vercel deployment.",
    stack: [
      "Solidity 0.8.31",
      "Foundry",
      "React 19",
      "TypeScript",
      "Vite",
      "wagmi + viem",
      "TanStack Query",
      "Tailwind CSS 4",
      "Sepolia",
    ],
    metrics: [
      { value: "55", label: "Foundry tests passing" },
      { value: "100%", label: "Line, statement, branch and function coverage" },
      { value: "4", label: "Fuzz functions at 256 runs each" },
      { value: "3", label: "Explorers with verified source" },
    ],
    cardMetrics: [
      { value: "55", label: "Foundry tests" },
      { value: "100%", label: "Coverage, all metrics" },
      { value: "3", label: "Verified explorers" },
    ],
    live: "https://crowdfund-dapp-beta.vercel.app/",
    source: "https://github.com/Hassan5737/crowdfunding",
    address: "0x6a1912c6c82D0a004828422B1CAB0453B5a82799",
    verified: {
      label: "CrowdFund on Etherscan",
      href: "https://sepolia.etherscan.io/address/0x6a1912c6c82D0a004828422B1CAB0453B5a82799#code",
    },
    sourcify: {
      label: "Sourcify exact match",
      href: "https://repo.sourcify.dev/contracts/full_match/11155111/0x6a1912c6c82D0a004828422B1CAB0453B5a82799/",
    },
    screenshots: [
      {
        src: "/images/projects/crowdfunding-home.webp",
        alt: "CrowdFund landing page on desktop with the headline Crowdfunding that settles itself and the campaign lifecycle panel.",
        caption: "Landing page — read-only access without a wallet.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/crowdfunding-create.webp",
        alt: "CrowdFund create page with campaign terms, goal input, start and deadline pickers and a live duration preview.",
        caption: "Create campaign — timing and 90-day cap previewed before launch.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/crowdfunding-mobile.webp",
        alt: "CrowdFund landing page on a phone, showing the hero, browse campaigns button and lifecycle rules.",
        caption: "Mobile landing page.",
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    portfolio: {
      home: "/images/projects/crowdfunding-home.webp",
      caption: "CrowdFund — campaign lifecycle and read-only landing page on Sepolia.",
      homeAlt:
        "CrowdFund landing page showing the headline Crowdfunding that settles itself and the campaign lifecycle panel.",
      homeWidth: 1440,
      homeHeight: 900,
    },
    architecture: {
      layers: [
        {
          label: "Client",
          items: ["React 19 SPA", "wagmi + viem", "TanStack Query", "Typed ABI from Foundry artifact"],
        },
        {
          label: "Read / write",
          items: ["Injected wallet for writes", "Public Sepolia RPC for reads", "simulateContract before signing", "Chunked event logs from deploy block"],
        },
        {
          label: "Contracts",
          items: ["CrowdFund", "Immutable HSN token address", "No owner, no upgrade path"],
        },
        {
          label: "Chain",
          items: ["Ethereum Sepolia · 11155111", "Hassan (HSN) ERC-20", "No backend or database"],
        },
      ],
      note: "The site is a static single-page app. Every number on screen is read from the contract or decoded from its events; there is no server between the browser and Sepolia.",
    },
    decisions: [
      {
        title: "One immutable funding token",
        body: "The constructor takes the HSN token address and stores it as immutable, so every campaign in a deployment is denominated in the same ERC-20. That keeps accounting and approvals simple, at the cost of not supporting multi-token raises from one contract.",
      },
      {
        title: "A 90-day maximum window",
        body: "launch() rejects a start in the past, an end at or before the start, and a deadline more than 90 days from launch. It bounds how long backer funds can sit in a campaign, and rules out open-ended raises.",
      },
      {
        title: "Checks-effects-interactions on every outflow",
        body: "unpledge, claim and refund write storage and emit before calling token.transfer. refund() also zeroes the caller's pledge, so a second refund has nothing to return.",
      },
      {
        title: "Refunds shrink the claimable total",
        body: "campaign.pledged is reduced by each refund, so claim() can only move tokens that are still in the contract. A dedicated test pledges, refunds a failed campaign, re-pledges and claims the exact new total.",
      },
      {
        title: "Simulate first, then ask for a signature",
        body: "Every frontend write goes through simulateContract before the wallet prompt. Actions the contract would reject are disabled with an explanation, and contract revert strings are mapped to plain sentences.",
      },
    ],
    security: [
      "Checks-effects-interactions in unpledge, claim and refund: storage changes and events happen before external token calls.",
      "All four ERC-20 calls check the returned bool and revert with \"Transfer failed\" when the token returns false; a mock token exercises those paths.",
      "Every function rejects a non-existent campaign before checking timing, and launch() requires endAt > startAt.",
      "Refund accounting zeroes the caller's pledge and reduces the campaign total before transferring; claim() cannot overdraw after refunds.",
      "cancel() is creator-only and only before start; claim() is creator-only, once, after a successful deadline; campaign duration is capped at 90 days.",
      "The frontend simulates writes first and disables actions that cannot succeed, so obvious reverts never reach the signing prompt.",
    ],
    tests: [
      {
        name: "Foundry test suite",
        result: "55 passed · 0 failed",
        detail: "51 unit, boundary and end-to-end tests plus 4 fuzz functions at 256 runs each.",
      },
      {
        name: "Coverage",
        result: "100%",
        detail: "Lines 55/55, statements 48/48, branches 52/52, functions 7/7 on src/CrowdFund.sol.",
      },
      {
        name: "Frontend checks",
        result: "Exit 0",
        detail: "typecheck, lint and production build re-run for the release.",
      },
    ],
    testNote:
      "Reverts, timestamp boundaries and failed token transfers are tested on purpose. Tests and coverage are not a security audit.",
    limitations: [
      "Deployed on Sepolia only with test HSN; not audited and not suitable for real funds.",
      "The production deployment currently has count() == 0. Wallet write flows are covered by Foundry tests and client-side simulation but have not been exercised end-to-end from the deployed UI yet.",
      "No SafeERC20 and no ReentrancyGuard: the contract relies on standard ERC-20 return semantics and checks-effects-interactions. Fee-on-transfer, rebasing or non-standard tokens are unsupported.",
      "Zero-value pledges and a zero goal are accepted; count is never decremented, so IDs are never reused.",
      "Only injected wallets are supported; campaign history is reconstructed from chunked RPC logs, which would need an indexer at larger scale.",
    ],
    nextSteps: [
      "Adopt SafeERC20 and OpenZeppelin ReentrancyGuard, then re-run the coverage report.",
      "Exercise a full launch → pledge → claim/refund flow on Sepolia from the deployed UI and link the real transactions.",
      "Add campaign metadata (name, description, image) and an indexer for a larger campaign history.",
      "Commission an independent audit before any mainnet deployment.",
    ],
    excerpt: {
      file: "src/CrowdFund.sol · refund()",
      note: "Refunds reduce the stored total and zero the caller's pledge before transferring, so the creator can never claim the same tokens twice.",
      code: `function refund(uint256 _id) external {
    Campaign storage campaign = campaigns[_id];
    require(campaign.creator != address(0), "Campaign does not exist");
    require(block.timestamp > campaign.endAt, "not ended");
    require(campaign.pledged < campaign.goal, "pledged >= goal");

    uint256 bal = pledgedAmount[_id][msg.sender];
    require(bal > 0, "Nothing to refund");

    campaign.pledged -= bal;
    pledgedAmount[_id][msg.sender] = 0;

    emit Refund(_id, msg.sender, bal);

    require(token.transfer(msg.sender, bal), "Transfer failed");
}`,
    },
  },
  {
    slug: "three-key-vault",
    kind: "blockchain",
    index: "02",
    name: "Three Key Vault",
    eyebrow: "Escrow · Ethereum Sepolia",
    tagline: "A three-party Ether escrow where two approvals release and an arbiter breaks ties.",
    seoDescription:
      "Three Key Vault case study: a Solidity escrow with role-based access, custom errors, 18 Foundry tests, 100% coverage and a React interface.",
    summary:
      "An Ether escrow for a buyer, a seller and an arbiter. The deposit stays locked until both parties approve. If either raises a dispute, the arbiter chooses who receives the funds. The web app reads any vault, acts according to the connected role, and can deploy a fresh escrow from the browser.",
    problem: [
      "Paying first trusts the seller; shipping first trusts the buyer. A neutral escrow needs explicit rules for who can approve, what happens when one side disagrees, and how the money moves when a recipient refuses it.",
      "The interface also has to be honest about a small contract: it emits no events, keeps no released flag, and cannot undo a completed payout.",
    ],
    solution: [
      "Escrow.sol fixes three roles at deployment and keeps two approval flags, a dispute flag and the deposit amount. approveByBuyer and approveBySeller record approval and call an internal release only when both are set and no dispute is open. Either party can raise a dispute; only the arbiter can resolve it.",
      "Native ETH is sent with a low-level call. A failed transfer reverts with Escrow_TransferFailed, which reverts the whole state transition rather than leaving a half-finished payout.",
      "The interface simulates every write first, disables actions that cannot succeed, translates all six custom errors into plain sentences, and derives vault status from approvals, the dispute flag and the balance instead of guessing from missing events.",
    ],
    role: "Solo developer — Solidity contract, Foundry test suite, Sepolia deployment, React interface and Vercel deployment.",
    stack: [
      "Solidity 0.8.31",
      "Foundry",
      "React 19",
      "TypeScript (strict)",
      "wagmi + viem",
      "TanStack Query",
      "Plain CSS with design tokens",
      "Sepolia",
    ],
    metrics: [
      { value: "18", label: "Foundry tests passing" },
      { value: "100%", label: "Line, statement, branch and function coverage" },
      { value: "6", label: "Custom errors, each covered by a negative test" },
      { value: "0.01 ETH", label: "Reference vault deposit on Sepolia" },
    ],
    cardMetrics: [
      { value: "18", label: "Foundry tests" },
      { value: "100%", label: "Coverage, all metrics" },
      { value: "6", label: "Custom errors tested" },
    ],
    live: "https://escrow-smart-contract-nu.vercel.app/",
    source: "https://github.com/Hassan5737/escrow-smart-contract",
    address: "0x87Be26BfA7714A1E50aAF60C712f7b3dc3Bc809D",
    verified: {
      label: "Escrow on Etherscan",
      href: "https://sepolia.etherscan.io/address/0x87Be26BfA7714A1E50aAF60C712f7b3dc3Bc809D#code",
    },
    sourcify: {
      label: "Sourcify exact match",
      href: "https://repo.sourcify.dev/contracts/full_match/11155111/0x87Be26BfA7714A1E50aAF60C712f7b3dc3Bc809D/",
    },
    screenshots: [
      {
        src: "/images/projects/three-key-vault-home.webp",
        alt: "Three Key Vault landing page with the Inspect the vault heading, vault address field and a ring diagram of buyer, seller and arbiter around 0.01 ETH.",
        caption: "Vault inspector — read any escrow without a wallet.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/three-key-vault-inspector.webp",
        alt: "Three Key Vault inspector showing 0.01 ETH balance, role holders, waiting approvals state and role-gated vault actions.",
        caption: "Inspector state — roles, approvals and the action panel derived from chain data.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/three-key-vault-create.webp",
        alt: "Three Key Vault create page with buyer, seller, arbiter and deposit fields beside an explanation of how the keys work.",
        caption: "Create a vault — deploy a fresh escrow from the browser.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/three-key-vault-mobile.webp",
        alt: "Three Key Vault mobile landing page showing the three-node ring around 0.01 ETH and vault inspector below.",
        caption: "Mobile vault inspector.",
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    portfolio: {
      home: "/images/projects/three-key-vault-home.webp",
      caption: "Three Key Vault — the buyer, seller and arbiter ring around a 0.01 ETH reference vault.",
      homeAlt:
        "Three Key Vault landing page with the Inspect the vault heading, vault address field and the three-node ring diagram.",
      homeWidth: 1440,
      homeHeight: 900,
    },
    architecture: {
      layers: [
        {
          label: "Client",
          items: ["React 19 + Vite", "EIP-6963 wallet discovery", "wagmi + viem", "Simulate every write"],
        },
        {
          label: "Read / write",
          items: ["Injected wallet", "Public Sepolia RPC", "TanStack Query block refetch", "Role-based action panel"],
        },
        {
          label: "Contract",
          items: ["Escrow", "Buyer · Seller · Arbiter", "Custom errors", "No events, no upgrade path"],
        },
        {
          label: "Chain",
          items: ["Ethereum Sepolia · 11155111", "Native ETH deposit", "Static Vercel frontend"],
        },
      ],
      note: "No backend, database or indexer. Every state label is computed from the vault's public getters and its ETH balance.",
    },
    decisions: [
      {
        title: "Six typed custom errors",
        body: "Role and state failures revert with named errors instead of long strings, and the UI maps all six to plain explanations. The trade-off is that raw reverts are less readable in a block explorer without the ABI.",
      },
      {
        title: "Three fixed roles, one vault",
        body: "Buyer, seller and arbiter are set at deployment. Approvals are recorded per role, and either party can open a dispute; only the arbiter can resolve it.",
      },
      {
        title: "Native ETH through low-level calls",
        body: "Payouts use call{value: amount}(\"\") and revert with Escrow_TransferFailed on failure rather than leaving a partially applied payout.",
      },
      {
        title: "A UI that derives state from the chain",
        body: "Because the contract emits no events and has no released flag, the interface computes status from approvals, the dispute flag and balance. That makes the interface useful without inventing hidden state, but the missing finalization belongs in the contract.",
      },
      {
        title: "Deploy from the browser, then read back",
        body: "The create flow checksum-validates addresses, rejects zero values, warns when roles share an address, and reads the new vault's roles and amount back from chain after deployment.",
      },
    ],
    security: [
      "Every state-changing function checks msg.sender: buyer, seller, either party for a dispute, and only the arbiter for resolution.",
      "All six custom errors are covered by negative tests, including a recipient that rejects Ether.",
      "releaseIfAgreed only pays the seller when both approval flags are true and no dispute has been raised.",
      "A rejected ETH transfer reverts with Escrow_TransferFailed, undoing the approval state in the same transaction.",
      "Frontend writes are simulated before the wallet opens; the create form validates addresses and amounts client-side.",
    ],
    tests: [
      {
        name: "Foundry test suite",
        result: "18 passed · 0 failed",
        detail: "Success paths, every role check, all custom errors, dispute outcomes and recipients that reject Ether.",
      },
      {
        name: "Coverage",
        result: "100%",
        detail: "Lines, statements, branches and functions on src/Escrow.sol.",
      },
      {
        name: "Deployment verification",
        result: "3 explorers",
        detail: "Source verified on Etherscan, Blockscout and Sourcify.",
      },
    ],
    testNote:
      "The tests document failure paths as carefully as success paths. They are not a security audit.",
    limitations: [
      "No finalized or released state: approval flags are not reset after a payout, and raiseDispute has no settlement guard.",
      "resolveDispute can be called again after a payout; today it reverts only because the balance is zero. If extra ETH is sent to the contract later, the arbiter could trigger another payout.",
      "No reentrancy guard, no checks-effects-interactions state transition, no events, and the constructor accepts zero addresses or a zero deposit. The UI guards creation on the client, but the contract does not.",
      "This is an educational testnet implementation. It is not audited and must not hold real funds.",
    ],
    nextSteps: [
      "Add a finalized flag, reset approvals and the dispute flag on payout, and emit events for every transition.",
      "Reject zero addresses and zero deposits in the constructor, and add a reentrancy guard.",
      "Expand tests around post-release calls, then commission an audit before handling real funds.",
    ],
    excerpt: {
      file: "src/Escrow.sol · releaseIfAgreed()",
      note: "Release happens only at the intersection of both approvals and no dispute, and a rejected transfer reverts the whole call.",
      code: `function releaseIfAgreed() internal {
    if (buyerApproved && sellerApproved && !isDisputeRaised) {
        (bool success, ) = seller.call{value: amount}("");
        if (!success) revert Escrow_TransferFailed();
    }
}

function approveByBuyer() external {
    if (msg.sender != buyer) revert Escrow_onlyBuyer();
    buyerApproved = true;

    releaseIfAgreed();
}`,
    },
  },
  {
    slug: "english-auction",
    kind: "blockchain",
    index: "03",
    name: "English Auction",
    eyebrow: "NFT auction · Ethereum Sepolia",
    tagline: "A single-lot NFT auction with pull payments and a seven-day clock.",
    seoDescription:
      "English Auction case study: a Solidity NFT auction with pull-payment refunds, safe settlement, 22 Foundry tests, 100% coverage and a React frontend.",
    summary:
      "A decentralized English auction for HassanNFT token #0. The seller approves the auction contract and starts a seven-day sale. Bidders outbid each other on-chain, outbid funds wait in a pull-payment ledger, and after the clock anyone can settle the NFT and proceeds exactly once.",
    problem: [
      "A naive auction refunds the previous bidder inside bid(). If that bidder is a contract that rejects Ether, every new bid reverts and the auction cannot continue.",
      "Settlement has a second trap: the NFT and the seller's proceeds leave the contract through external calls, so the ended flag has to be set before those calls and a failed settlement must stay retryable.",
    ],
    solution: [
      "EnglishAuction keeps the current leader's bid in highestBid but credits outbid amounts to a bids[address] mapping. Withdrawals are pulled separately and zero the credit before sending ETH.",
      "start() moves HassanNFT token #0 into the contract for seven days. bid() requires a strictly higher amount. end() is permissionless after endAt, sets ended before any external call, and transfers the NFT and proceeds; if any call fails, the whole settlement reverts and can be retried.",
      "The frontend reads the lot and its event history from Sepolia, lets anyone browse and inspect the ledger without a wallet, simulates every write, and requires an explicit acknowledgement before the irreversible start().",
    ],
    role: "Solo developer — Solidity contract, Foundry test suite, Sepolia deployment, React frontend and Vercel deployment.",
    stack: [
      "Solidity 0.8.37",
      "Foundry 1.10.1",
      "React 19",
      "TypeScript 5.9",
      "Vite 8",
      "wagmi + viem",
      "TanStack Query",
      "Tailwind CSS 4",
      "Sepolia",
    ],
    metrics: [
      { value: "22", label: "Foundry tests passing" },
      { value: "100%", label: "Line, statement, branch and function coverage" },
      { value: "7 days", label: "Fixed auction duration" },
      { value: "0.01 ETH", label: "Starting bid for HassanNFT #0" },
    ],
    cardMetrics: [
      { value: "22", label: "Foundry tests" },
      { value: "100%", label: "Coverage, all metrics" },
      { value: "7 days", label: "Fixed auction clock" },
    ],
    live: "https://english-auction-iota.vercel.app/",
    source: "https://github.com/Hassan5737/english-auction",
    address: "0x60A26d0D8dFf09B0B911e9c02FFe25AA7C70eA54",
    verified: {
      label: "EnglishAuction on Etherscan",
      href: "https://sepolia.etherscan.io/address/0x60A26d0D8dFf09B0B911e9c02FFe25AA7C70eA54#code",
    },
    sourcify: {
      label: "Sourcify exact match",
      href: "https://repo.sourcify.dev/contracts/full_match/11155111/0x60A26d0D8dFf09B0B911e9c02FFe25AA7C70eA54/",
    },
    screenshots: [
      {
        src: "/images/projects/english-auction-home.webp",
        alt: "English Auction landing page with the headline The gavel falls once and a card for HassanNFT token 0 with artwork, starting bid 0.01 ETH and a not started status.",
        caption: "The saleroom — lot status, starting bid, clock and verified contract links, readable without a wallet.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/english-auction-lot.webp",
        alt: "English Auction lot page for HassanNFT #0 with the artwork, current bid panel and minimum next bid.",
        caption: "Lot page — current bid and minimum next bid read from the contract.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/english-auction-activity.webp",
        alt: "English Auction activity ledger page with filters for bids, settlements and withdrawals and an empty event ledger before the auction starts.",
        caption: "Activity — every bid, withdrawal and settlement decoded from contract events.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/english-auction-my-activity.webp",
        alt: "English Auction My activity page showing a connect wallet prompt for personal rows and a note that the public record is always open.",
        caption: "My activity — wallet-gated personal rows; the public ledger stays open.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/english-auction-mobile.webp",
        alt: "English Auction mobile landing page with the headline, lot summary and starting bid.",
        caption: "Mobile landing page.",
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    portfolio: {
      home: "/images/projects/english-auction-home.webp",
      caption: "English Auction — the single lot, seven-day clock and on-chain settlement rules.",
      homeAlt:
        "English Auction landing page showing the gavel headline and the HassanNFT token 0 lot card with artwork.",
      homeWidth: 1440,
      homeHeight: 900,
    },
    architecture: {
      layers: [
        {
          label: "Client",
          items: ["React 19 + Vite", "wagmi + viem", "Simulate-first writes", "Event history with Blockscout fallback"],
        },
        {
          label: "Contracts",
          items: ["EnglishAuction", "Holds HassanNFT #0 in custody", "bids mapping for pull refunds", "No admin or pause"],
        },
        {
          label: "Asset",
          items: ["HassanNFT · ERC-721", "Token ID 0", "Metadata and artwork on IPFS"],
        },
        {
          label: "Chain",
          items: ["Ethereum Sepolia · 11155111", "ETH bidding", "Static frontend, no backend"],
        },
      ],
      note: "The auction contract never pushes ETH to an outbid bidder. Refunds and the winner's settlement are separate paths: withdraw() for bidders, end() for the lot.",
    },
    decisions: [
      {
        title: "Pull payments for outbid bidders",
        body: "When a higher bid arrives, the old leader's amount is credited to bids[address] instead of being pushed to them. A bidder that rejects ETH cannot block the next bid, and outbid bidders withdraw on their own schedule.",
      },
      {
        title: "The active bid stays in the contract",
        body: "The leader's current bid is not withdrawable credit; only outbid amounts sit in bids. If the same address raises its own bid, the previous amount becomes withdrawable while the new amount remains the highest bid.",
      },
      {
        title: "Settlement can be retried",
        body: "end() is permissionless after endAt, sets ended before the NFT transfer and seller payment, and lets the whole transaction revert if either call fails. A failed settlement does not strand the lot.",
      },
      {
        title: "One NFT, one seven-day lot",
        body: "Each deployment auctions a single token ID for a fixed seven days. start() is seller-only and irreversible, which is simple to reason about but means a new lot needs a new deployment.",
      },
      {
        title: "Simulate first, acknowledge the irreversible step",
        body: "Writes are simulated before the wallet prompt, the network is checked before every write, and start() requires an explicit acknowledgement because it locks the NFT for the full seven days.",
      },
    ],
    security: [
      "Pull-payment refunds: outbid funds sit in bids and never leave inside bid(), so a rejecting recipient cannot grief the auction.",
      "withdraw() zeroes the caller's balance before the external call and reverts the whole withdrawal if the transfer fails.",
      "end() sets ended = true before transferring the NFT or paying the seller; a failed call reverts the flag too, so settlement can be retried.",
      "start() requires the seller and moves HassanNFT #0 into custody for the full seven days. With no bids, end() returns the NFT to the seller.",
      "The frontend simulates every write first and never asks for a private key or seed phrase; only public VITE_ configuration and contract reads are used.",
    ],
    tests: [
      {
        name: "Foundry test suite",
        result: "22 passed · 0 failed",
        detail: "22 tests covering start, bidding, outbidding, withdrawals, settlement and failure paths, including a fuzz test at 256 runs.",
      },
      {
        name: "Coverage",
        result: "100%",
        detail: "Lines 38/38, statements 35/35, branches 23/23, functions 5/5 on src/EnglishAuction.sol.",
      },
      {
        name: "Deployment verification",
        result: "3 explorers",
        detail: "EnglishAuction verified on Etherscan, Blockscout and Sourcify.",
      },
    ],
    testNote:
      "The suite covers the failure paths that make pull payments necessary. Tests and coverage are not a security audit.",
    limitations: [
      "start() is irreversible: the NFT is locked for seven days with no cancellation, pause or admin escape hatch. Duration is fixed and bidding is ETH-only.",
      "There is no minimum bid increment beyond 1 wei above the highest bid.",
      "Seller proceeds are pushed inside end(); if the seller cannot receive ETH, settlement reverts until the seller can accept it. A pull-payment design would remove that coupling.",
      "A contract-based winner must implement the ERC-721 receiver interface, or safeTransferFrom in end() reverts.",
      "Public RPC limits can delay event history (the app falls back to Blockscout), and public IPFS gateways can delay metadata. Testnet only; not audited.",
    ],
    nextSteps: [
      "Move seller proceeds to pull payments so settlement no longer depends on the seller accepting ETH.",
      "Add a configurable minimum bid increment and optional duration for reusable deployments.",
      "Capture a full wallet flow on Sepolia (approve, start, bid, withdraw, end) and link the real transactions.",
      "Commission an independent audit before considering mainnet use.",
    ],
    excerpt: {
      file: "src/EnglishAuction.sol · withdraw() and end()",
      note: "withdraw() clears credit before sending ETH, and end() sets ended before any external call so a failed settlement reverts cleanly and can be retried.",
      code: `function withdraw() external {
    uint256 bal = bids[msg.sender];
    bids[msg.sender] = 0;

    (bool success, ) = payable(msg.sender).call{value: bal}("");
    require(success, "Transfer failed");

    emit Withdraw(msg.sender, bal);
}

function end() external {
    require(started, "not started");
    require(block.timestamp >= endAt, "not ended");
    require(!ended, "ended");

    ended = true;
    if (highestBidder != address(0)) {
        nft.safeTransferFrom(address(this), highestBidder, nftId);
        (bool success, ) = payable(seller).call{value: highestBid}("");
        require(success, "Transfer failed");
    } else {
        nft.safeTransferFrom(address(this), seller, nftId);
    }

    emit End(highestBidder, highestBid);
}`,
    },
  },
  {
    slug: "token-vesting",
    kind: "blockchain",
    index: "04",
    name: "Token Vesting",
    eyebrow: "Token vesting · Ethereum Sepolia",
    tagline: "A 12-month USDC vesting schedule anyone can release and nobody can redirect.",
    seoDescription:
      "Token Vesting case study: an ERC-20 vesting contract with a 3-month cliff, 90-day unlock steps, 20 Foundry tests, a live dashboard and a time-travel simulator.",
    summary:
      "A time-based ERC-20 vesting contract with a 3-month cliff and 90-day unlock steps, paired with a live Sepolia dashboard and a time-travel simulator that mirrors the contract's BigInt math in the browser. Anyone can trigger a release; the tokens can only go to the immutable beneficiary.",
    problem: [
      "Token grants are often promised on a schedule but settled by hand. That creates avoidable trust gaps: a beneficiary can be given access too early, 'vested' can mean whatever an operator says it means, and release timing becomes an off-chain coordination task.",
      "The contract has to make the schedule enforceable and legible at the same time. A beneficiary or reviewer should be able to see what is locked, what has vested and what is releasable without trusting a dashboard's private database.",
    ],
    solution: [
      "TokenVesting fixes the token, beneficiary, start, cliff, duration and total amount in immutable storage. vestedAmount() steps through 90-day intervals after the cliff, and release() transfers everything currently due to the beneficiary using SafeERC20.",
      "The frontend reads live values from Sepolia through public RPC, draws the unlock staircase, and lets anyone trigger release() when tokens are actually due. A simulator repeats the contract formula in BigInt and shares boundary tests with the frontend so it can explain future dates without pretending a local calculation is on-chain truth.",
      "The live deployment currently holds 0 USDC, so the interface shows 'not fully funded' and zero releasable instead of demo numbers. That honest empty state is part of the product.",
    ],
    role: "Solo developer — Solidity contract, Foundry test suite, Sepolia deployment, React dashboard, simulator and frontend Vitest tests.",
    stack: [
      "Solidity 0.8.31",
      "Foundry",
      "OpenZeppelin SafeERC20",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Vitest",
      "Sepolia",
    ],
    metrics: [
      { value: "20", label: "Foundry tests passing" },
      { value: "100%", label: "Line, statement and function coverage" },
      { value: "87.5%", label: "Branch coverage (7/8)" },
      { value: "14", label: "Frontend Vitest tests for the mirrored math" },
    ],
    cardMetrics: [
      { value: "20", label: "Foundry tests" },
      { value: "100%", label: "Line coverage" },
      { value: "14", label: "Vitest math tests" },
    ],
    live: "https://token-vesting-navy.vercel.app/",
    source: "https://github.com/Hassan5737/token-vesting",
    address: "0xe1Fd63B137bb4B2Cf7c00E2Aef767C5784F0AD22",
    verified: {
      label: "TokenVesting on Etherscan",
      href: "https://sepolia.etherscan.io/address/0xe1Fd63B137bb4B2Cf7c00E2Aef767C5784F0AD22#code",
    },
    sourcify: {
      label: "Sourcify exact match",
      href: "https://repo.sourcify.dev/contracts/full_match/11155111/0xe1Fd63B137bb4B2Cf7c00E2Aef767C5784F0AD22/",
    },
    screenshots: [
      {
        src: "/images/projects/token-vesting-hero.webp",
        alt: "Token Vesting dashboard hero with the headline 100 USDC released on a clock no one can rush and a verified contract panel.",
        caption: "Public vesting ledger — the headline states the schedule and the verified contract address.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/token-vesting-dashboard.webp",
        alt: "Token Vesting live dashboard showing 0% vested, a not fully funded notice, released and releasable amounts and a countdown to the next step.",
        caption: "Live dashboard — 0% vested and 0 USDC released, because that is the on-chain state.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/token-vesting-timeline.webp",
        alt: "Token Vesting timeline chart with a step line showing the unlock staircase after a cliff.",
        caption: "Timeline — the unlock staircase derived from 90-day intervals.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/token-vesting-simulator.webp",
        alt: "Token Vesting time-travel simulator with a date slider and a schedule table for Day 0.",
        caption: "Simulator — same formula as the contract, kept in BigInt and tested at the boundaries.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/token-vesting-release.webp",
        alt: "Token Vesting release panel showing release conditions, a 0 USDC releasable amount and a disabled release button before the cliff.",
        caption: "Release panel — disabled with the reason before the cliff and while the contract is unfunded.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/token-vesting-mobile.webp",
        alt: "Token Vesting mobile hero showing the 100 USDC headline, verified badge and contract links.",
        caption: "Mobile vesting ledger.",
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    portfolio: {
      home: "/images/projects/token-vesting-hero.webp",
      caption: "Token Vesting — the schedule, the live dashboard and the simulator share one source of truth.",
      homeAlt:
        "Token Vesting dashboard hero with the headline 100 USDC released on a clock no one can rush and a verified contract panel.",
      homeWidth: 1440,
      homeHeight: 900,
    },
    architecture: {
      layers: [
        {
          label: "Client",
          items: ["React dashboard", "BigInt simulator", "Vitest boundary tests", "No wallet needed to read"],
        },
        {
          label: "Read / write",
          items: ["Public Sepolia RPC with fallback", "Anyone can call release()", "On-chain logs scanned from deploy block"],
        },
        {
          label: "Contract",
          items: ["TokenVesting", "Immutable beneficiary and schedule", "SafeERC20", "No owner, pause or admin"],
        },
        {
          label: "Token",
          items: ["USDC · ERC-20", "6 decimals", "Sepolia testnet"],
        },
      ],
      note: "There is no backend and no indexer. The dashboard reads the vesting contract and the USDC balance directly; release history is derived from emitted logs.",
    },
    decisions: [
      {
        title: "Immutable terms, no admin",
        body: "The constructor fixes the token, beneficiary, start, cliff, duration and total amount. There is no owner, pause or withdrawal path, so the schedule cannot be edited after deployment.",
      },
      {
        title: "Anyone can release, only one address can receive",
        body: "release() is permissionless so the beneficiary never depends on an operator. The worst case is someone paying gas to send already-vested tokens to the rightful beneficiary.",
      },
      {
        title: "90-day unlock steps",
        body: "Vesting is linear by interval: elapsed 90-day steps divided by total steps, multiplied by the total amount, with a 3-month cliff. It is easier to explain and audit than a per-second drip, but funds unlock in steps rather than continuously.",
      },
      {
        title: "Mirror the math in the simulator",
        body: "The frontend repeats the formula in BigInt and covers pre-start, cliff, interval, end and released-subtraction cases with 14 Vitest tests. The timeline can answer 'what about month 6?' without pretending local arithmetic is on-chain truth.",
      },
      {
        title: "Show the empty state honestly",
        body: "The deployed contract holds 0 USDC and no release has happened. The dashboard says so instead of shipping demo balances, which keeps the interface trustworthy before the schedule is funded.",
      },
    ],
    security: [
      "SafeERC20 handles the token transfer, and released is incremented before safeTransfer (checks-effects-interactions).",
      "token, beneficiary, cliff, start, duration and totalAmount are immutable; there is no owner, admin, pause or alternative withdrawal path.",
      "The constructor rejects a zero token or beneficiary, a cliff longer than the schedule, a zero duration and a zero amount.",
      "release() reverts before the cliff and when nothing is due; tokens can only go to the configured beneficiary.",
      "Permissionless release is intentional: a caller chooses when to trigger it, never who receives the tokens or how much.",
    ],
    tests: [
      {
        name: "Foundry test suite",
        result: "20 passed · 0 failed",
        detail: "Constructor validation, cliff and interval vesting math, release behavior and event emission.",
      },
      {
        name: "Contract coverage",
        result: "100% lines · 87.5% branches",
        detail: "Lines 27/27, statements 22/22, functions 4/4; branches 7/8 on src/TokenVesting.sol.",
      },
      {
        name: "Frontend Vitest suite",
        result: "14 passed · 1 file",
        detail: "Mirrored BigInt math: before start, before cliff, at cliff, each interval, end and released subtraction.",
      },
    ],
    testNote:
      "Foundry covers the contract and Vitest covers the simulator's shared formula. Neither replaces a security audit.",
    limitations: [
      "Testnet demo and currently unfunded: the Sepolia contract holds 0 USDC, so no release has happened yet even though the schedule and interface are live.",
      "One beneficiary and one fixed schedule; there is no admin, revoke, pause or parameter change after deployment.",
      "Vesting is linear by 90-day intervals, not per-second; a 30-day month convention is hard-coded and the cliff must not exceed the total duration.",
      "SafeERC20 covers standard tokens such as 6-decimal USDC; fee-on-transfer or rebasing tokens are outside the design. Reads depend on public Sepolia RPC endpoints.",
      "Not audited and not production financial infrastructure.",
    ],
    nextSteps: [
      "Fund the deployed vesting contract with test USDC and record a real release transaction on Sepolia.",
      "Run both the Foundry and Vitest suites in CI and add tests for the one uncovered branch.",
      "Commission an independent audit before a production version is considered.",
    ],
    excerpt: {
      file: "src/TokenVesting.sol · release()",
      note: "State is updated before the SafeERC20 transfer, and the destination is immutable, so permissionless callers can trigger a release but never redirect one.",
      code: `function release() public {
    require(block.timestamp >= cliff, "Cliff not reached");

    uint256 unreleased = releasableAmount();

    require(unreleased > 0, "No tokens due for release");

    released += unreleased;

    token.safeTransfer(beneficiary, unreleased);

    emit TokensReleased(beneficiary, unreleased);
}`,
    },
  },
  {
    slug: "biology-originators",
    kind: "frontend",
    index: "F",
    name: "Biology Originators",
    eyebrow: "Frontend · React + TypeScript",
    tagline: "A responsive course browser for biology students and teachers.",
    seoDescription:
      "Biology Originators case study: a static React, TypeScript, Vite and Tailwind CSS frontend for browsing biology chapters, lessons and teachers, deployed on Vercel.",
    summary:
      "A static React single-page app that presents biology chapters, lessons and teachers in a structured, mobile-friendly interface. Built with React, TypeScript, Vite and Tailwind CSS, with production rewrites so deep links resolve on Vercel.",
    problem: [
      "A biology curriculum is not a flat list of pages. It has chapters, lessons inside each chapter and teacher profiles, and every one of those needs a URL that works on a refresh or a shared link.",
      "As a production SPA exercise, the build also had to survive case-sensitive import paths and client-side routing on Vercel rather than only working on a local dev server.",
    ],
    solution: [
      "App.tsx declares a small route table for the home page, teachers, courses, chapter lessons, social and contact pages, plus a catch-all 404. Chapters, lessons and teachers live in typed data modules so page components stay focused on presentation.",
      "Vite produces a static bundle, Tailwind CSS provides the responsive layout, and vercel.json rewrites every path to index.html so direct visits to nested routes resolve to the app.",
    ],
    role: "Solo developer — frontend architecture, interface, typed content data and Vercel deployment.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Vercel"],
    metrics: [
      { value: "6", label: "Routes in the SPA" },
      { value: "2", label: "Typed content modules (lessons, teachers)" },
      { value: "0", label: "Backend services or databases" },
    ],
    cardMetrics: [
      { value: "6", label: "SPA routes" },
      { value: "2", label: "Typed content modules" },
      { value: "0", label: "Backend services" },
    ],
    live: "https://biology-originators.vercel.app/",
    source: "https://github.com/Hassan5737/bio-origins-guide",
    screenshots: [
      {
        src: "/images/projects/biology-originators-home.webp",
        alt: "Biology Originators home page with a hero photograph, the headline Your Gateway to Mastering Biology and two call-to-action buttons.",
        caption: "Home — hero and entry points to courses and teachers.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/biology-originators-courses.webp",
        alt: "Biology Originators courses page listing the Plant Anatomy and Physiology chapter with its first lessons and a progress bar.",
        caption: "Courses — chapters and lessons organized in sequence.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/biology-originators-teachers.webp",
        alt: "Biology Originators teachers page with four educator cards showing portraits, names and subject tags.",
        caption: "Teachers — educator profiles with subject tags.",
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/images/projects/biology-originators-mobile.webp",
        alt: "Biology Originators home page on a phone with a compact navigation bar, hero heading and stacked buttons.",
        caption: "Mobile home page.",
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    portfolio: {
      home: "/images/projects/biology-originators-home.webp",
      caption: "Biology Originators — structured chapters, lessons and teacher profiles in one static React app.",
      homeAlt:
        "Biology Originators home page with the headline Your Gateway to Mastering Biology over a group photograph.",
      homeWidth: 1440,
      homeHeight: 900,
    },
    architecture: {
      layers: [
        {
          label: "Browser",
          items: ["React pages", "React Router routes", "Shared UI components"],
        },
        {
          label: "Content",
          items: ["lessons.ts · chapters and lessons", "teachers.ts · educator profiles", "Bundled at build time"],
        },
        {
          label: "Hosting",
          items: ["Vite static build", "Vercel", "Rewrite all paths to index.html"],
        },
      ],
      note: "Everything runs in the browser. There is no API, database, authentication layer or server runtime.",
    },
    decisions: [
      {
        title: "An explicit route table",
        body: "App.tsx lists every path, including teacher detail, chapter and lesson routes, and a catch-all 404. Reading the application structure takes one file.",
      },
      {
        title: "Content in typed data modules",
        body: "Chapters, lessons and teachers live in dedicated TypeScript data modules rather than inside page components. That keeps content edits predictable and pages focused on rendering.",
      },
      {
        title: "Production rewrites for SPA routes",
        body: "vercel.json rewrites every path to index.html, so a direct visit to /courses or a nested lesson URL loads the app instead of a 404. Case-sensitive import paths were also cleaned up for the production build.",
      },
      {
        title: "Static build, no server runtime",
        body: "Vite outputs a static bundle hosted on Vercel. The trade-off is that accounts, progress persistence and a contact backend are out of scope for this version.",
      },
    ],
    security: [
      "Static content only: the site handles no accounts, payments, sessions or personal data.",
      "No secrets or server credentials exist in the client bundle.",
      "The contact form is presentation-only: submit calls preventDefault and posts to no endpoint.",
    ],
    tests: [
      {
        name: "Automated test suite",
        result: "None configured",
        detail: "The repository has no unit, integration or end-to-end tests for this frontend.",
      },
      {
        name: "Live route checks",
        result: "Passing",
        detail: "Home, courses, teachers and lesson routes loaded on the Vercel deployment during the portfolio audit.",
      },
      {
        name: "Build",
        result: "Vite production build",
        detail: "The project is deployed as a static Vite build with SPA rewrites.",
      },
    ],
    testNote:
      "This is a frontend case study with no contract tests or coverage to report. Lack of tests is listed as a limitation, not hidden.",
    limitations: [
      "Frontend only: there is no backend, account system, saved progress or admin dashboard yet; all are listed as future work in the README.",
      "The contact form is a static UI without a submission endpoint, and teacher and lesson content are local TypeScript modules.",
      "No automated tests are configured, and SEO metadata is minimal and listed as a future improvement in the README.",
    ],
    nextSteps: [
      "Add a backend API and authentication, then persist course progress per student.",
      "Move teacher and lesson content behind an API and add an admin dashboard for content management.",
      "Add route smoke tests and component tests, improve metadata, and add meaningful accessibility checks.",
    ],
    excerpt: {
      file: "src/App.tsx · route table",
      note: "Every route in the app is declared in one place, including nested teacher, chapter and lesson paths plus a catch-all fallback.",
      code: `<Routes>
  <Route path="/" element={<Index />} />
  <Route path="/teachers" element={<Teachers />} />
  <Route path="/teachers/:teacherId" element={<Teachers />} />
  <Route path="/courses" element={<Courses />} />
  <Route path="/courses/:chapterId" element={<Courses />} />
  <Route path="/courses/:chapterId/:lessonId" element={<Lesson />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/social" element={<Social />} />
  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
  <Route path="*" element={<NotFound />} />
</Routes>`,
    },
  },
];

export const featuredCaseStudies = caseStudies.filter((study) => study.kind === "blockchain");
export const frontendCaseStudy = caseStudies.find((study) => study.kind === "frontend");

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getCaseStudyNeighbours(slug: string) {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  return {
    previous: index > 0 ? caseStudies[index - 1] : undefined,
    next: index >= 0 && index < caseStudies.length - 1 ? caseStudies[index + 1] : undefined,
  };
}

export interface MoreProject {
  index: string;
  name: string;
  tagline: string;
  description: string;
  repo: string;
  metrics: Metric[];
  certifiedContract?: string;
  verifiedLinks: ProjectLink[];
  note?: string;
}

export const moreBlockchainProjects: MoreProject[] = [
  {
    index: "M.01",
    name: "Tokenized Vault",
    tagline: "ERC-20 vault shares for proportional ownership of deposited assets.",
    description:
      "Deposit an ERC-20 token and receive shares representing a proportional claim on the vault. Covers share accounting, proportional withdrawals and the first-depositor rounding caveat.",
    repo: "https://github.com/Hassan5737/tokenized-vault",
    metrics: [
      { value: "16", label: "Foundry tests" },
      { value: "100%", label: "Coverage" },
    ],
    certifiedContract: "0xb8b18773100da9d6DABCf6ecbeEfcd77Ec8B1e12",
    verifiedLinks: [
      {
        label: "Etherscan",
        href: "https://sepolia.etherscan.io/address/0xb8b18773100da9d6DABCf6ecbeEfcd77Ec8B1e12#code",
      },
      {
        label: "Sourcify",
        href: "https://repo.sourcify.dev/contracts/full_match/11155111/0xb8b18773100da9d6DABCf6ecbeEfcd77Ec8B1e12/",
      },
    ],
    note: "Documented limits: raw token transfer returns are unchecked, there is no reentrancy guard, and the classic first-depositor inflation caveat applies.",
  },
  {
    index: "M.02",
    name: "Dutch Auction",
    tagline: "A time-based declining price for an NFT, settled when a buyer accepts.",
    description:
      "Starts at a fixed price and decreases continuously over the auction window. The Sepolia deployment runs a 100-second auction for HassanNFT token #0.",
    repo: "https://github.com/Hassan5737/dutch-auction",
    metrics: [
      { value: "20", label: "Foundry tests" },
      { value: "100%", label: "Coverage" },
    ],
    certifiedContract: "0xED37b338063213d9007F35Cec948D3CCaf02cdB5",
    verifiedLinks: [
      {
        label: "Etherscan",
        href: "https://sepolia.etherscan.io/address/0xED37b338063213d9007F35Cec948D3CCaf02cdB5#code",
      },
      {
        label: "Sourcify",
        href: "https://repo.sourcify.dev/contracts/full_match/11155111/0xED37b338063213d9007F35Cec948D3CCaf02cdB5/",
      },
    ],
  },
  {
    index: "M.03",
    name: "UUPS Upgradeable Proxy",
    tagline: "An ERC-1967 proxy with BoxV1 and BoxV2 implementations.",
    description:
      "A Foundry exercise in upgradeable contracts: an ERC-1967 proxy, initializer-disabled implementations, owner-gated _authorizeUpgrade, and an upgrade from BoxV1 to BoxV2 with state preserved.",
    repo: "https://github.com/Hassan5737/uups",
    metrics: [
      { value: "0", label: "Automated tests yet" },
      { value: "3", label: "Contracts matched on Sourcify" },
    ],
    certifiedContract: "0x420461788feeB80B55FFf1e5c65d6BD3e0F83b63",
    verifiedLinks: [
      {
        label: "Proxy on Etherscan",
        href: "https://sepolia.etherscan.io/address/0x420461788feeB80B55FFf1e5c65d6BD3e0F83b63#code",
      },
      {
        label: "Proxy on Sourcify",
        href: "https://repo.sourcify.dev/contracts/full_match/11155111/0x420461788feeB80B55FFf1e5c65d6BD3e0F83b63/",
      },
    ],
    note: "Deployment and upgrade exercise only: the repository has no automated test suite yet and is listed with that limit on purpose.",
  },
  {
    index: "M.04",
    name: "Hassan (HSN) ERC-20",
    tagline: "The owner-mintable ERC-20 used as CrowdFund's funding token.",
    description:
      "An OpenZeppelin ERC-20 with metadata, transfers, approvals, delegated transfers and owner-only minting. Deployed on Sepolia and wired into CrowdFund as its immutable funding token.",
    repo: "https://github.com/Hassan5737/erc20-token-project",
    metrics: [
      { value: "29", label: "Foundry tests" },
      { value: "100%", label: "Coverage" },
    ],
    certifiedContract: "0x95Bea4C3757c5143d12dAD30Eb93bEf58B9e88fB",
    verifiedLinks: [
      {
        label: "Etherscan",
        href: "https://sepolia.etherscan.io/address/0x95Bea4C3757c5143d12dAD30Eb93bEf58B9e88fB#code",
      },
      {
        label: "Sourcify",
        href: "https://repo.sourcify.dev/contracts/full_match/11155111/0x95Bea4C3757c5143d12dAD30Eb93bEf58B9e88fB/",
      },
    ],
  },
  {
    index: "M.05",
    name: "HassanNFT (ERC-721)",
    tagline: "The IPFS-backed NFT used by the English and Dutch auctions.",
    description:
      "An OpenZeppelin ERC-721 with per-token IPFS metadata and a minimal mint path. Token #0 is the lot in English Auction and the asset in Dutch Auction.",
    repo: "https://github.com/Hassan5737/erc721-nft-project",
    metrics: [
      { value: "13", label: "Foundry tests" },
      { value: "100%", label: "Coverage" },
    ],
    certifiedContract: "0x9b3FDaEa3b4f2C4732Cb932a45aE49bDb4b6edfE",
    verifiedLinks: [
      {
        label: "Etherscan address",
        href: "https://sepolia.etherscan.io/address/0x9b3FDaEa3b4f2C4732Cb932a45aE49bDb4b6edfE",
      },
      {
        label: "Sourcify (partial match)",
        href: "https://sourcify.dev/#/lookup/0x9b3FDaEa3b4f2C4732Cb932a45aE49bDb4b6edfE",
      },
    ],
    note: "Not source-verified on block explorers. Minting is open by design with no access control, and Sourcify matches the deployment only partially — not as an exact match.",
  },
];

export interface BackendProject {
  name: string;
  eyebrow: string;
  role: string;
  description: string;
  repo: string;
  stack: string[];
  evidence: string[];
  verified?: ProjectLink;
  sourcify?: ProjectLink;
  contractAddress: string;
}

export const backendProject: BackendProject = {
  name: "EduFlow",
  eyebrow: "Backend & team · Go, Gin, PostgreSQL",
  role: "Backend developer in a team of two; sole author of the blockchain certificate module.",
  description:
    "A Go, Gin and PostgreSQL education platform built as a DEPI final project. The backend covers identity, attendance, assessment, certificates, communication and reporting. The certificate module anchors a commitment hash on Sepolia through a small Solidity registry.",
  repo: "https://github.com/Akrambahy/EduFlow",
  stack: ["Go", "Gin", "PostgreSQL", "JWT + rotating refresh tokens", "Solidity", "Foundry"],
  evidence: [
    "98 Go test functions across 28 _test.go files; HTTP integration tests run against a real PostgreSQL database when TEST_DATABASE_URL is set.",
    "18 Foundry tests for CertificateRegistry with 100% line, statement, branch and function coverage.",
    "bcrypt at cost 12; HS256 JWTs with WithValidMethods and expiration required; 32-byte refresh tokens stored as SHA-256 hashes, rotated on use, with reuse revoking all sessions.",
    "RBAC through RequireRoles and IsAdmin; per-IP token-bucket limits on login, refresh and certificate verification.",
    "Chain integration is off by default. Certificate anchoring submits a commitment hash only — no personal data goes on-chain.",
  ],
  verified: {
    label: "CertificateRegistry on Etherscan",
    href: "https://sepolia.etherscan.io/address/0xCA8f44c292b06Bd44EDFD841f286dB06aBe728c3#code",
  },
  sourcify: {
    label: "Sourcify exact match",
    href: "https://repo.sourcify.dev/contracts/full_match/11155111/0xCA8f44c292b06Bd44EDFD841f286dB06aBe728c3/",
  },
  contractAddress: "0xCA8f44c292b06Bd44EDFD841f286dB06aBe728c3",
};
