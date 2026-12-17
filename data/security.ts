export interface EvidenceStat {
  value: string;
  label: string;
  detail: string;
}

export interface EvidenceItem {
  title: string;
  body: string;
  projects?: string[];
}

export interface EvidenceGroup {
  index: string;
  title: string;
  intro: string;
  items: EvidenceItem[];
}

export const evidenceStats: EvidenceStat[] = [
  {
    value: "211",
    label: "Foundry tests passing",
    detail: "193 across eight personal contract repos + 18 for EduFlow's CertificateRegistry, 0 failing.",
  },
  {
    value: "12",
    label: "Addresses matched on Sourcify",
    detail: "11 exact matches and 1 partial match across Sepolia deployments.",
  },
  {
    value: "100%",
    label: "Line coverage",
    detail: "Every tested contract codebase. Token Vesting branch coverage is 87.5% (7/8).",
  },
  {
    value: "98",
    label: "Go test functions in EduFlow",
    detail: "Across 28 test files, including HTTP integration tests against real PostgreSQL.",
  },
];

export const evidenceGroups: EvidenceGroup[] = [
  {
    index: "A",
    title: "Smart contract safeguards",
    intro: "Attached only where the contract code shows it.",
    items: [
      {
        title: "Checks-effects-interactions",
        body: "CrowdFund, English Auction and Token Vesting update state and emit before external calls. Three Key Vault and Tokenized Vault do not, and their case studies say so.",
        projects: ["CrowdFund", "English Auction", "Token Vesting"],
      },
      {
        title: "Pull payments",
        body: "English Auction credits outbid bidders in a bids mapping instead of pushing ETH inside bid(). A bidder that rejects Ether cannot block the next bid.",
        projects: ["English Auction"],
      },
      {
        title: "SafeERC20",
        body: "Token Vesting uses OpenZeppelin's SafeERC20 and increments released before transferring.",
        projects: ["Token Vesting"],
      },
      {
        title: "Access control & custom errors",
        body: "Three Key Vault gates every function by role and reverts with six named custom errors. HSN minting is owner-only; CrowdFund claim and cancel are creator-only.",
        projects: ["Three Key Vault", "Hassan (HSN)"],
      },
      {
        title: "Failed-transfer handling",
        body: "Three Key Vault and English Auction check low-level ETH call results and revert on failure. CrowdFund checks every ERC-20 return value. Escrow tests include recipients that refuse Ether.",
        projects: ["Three Key Vault", "English Auction", "CrowdFund"],
      },
    ],
  },
  {
    index: "B",
    title: "Testing failure paths",
    intro: "Reverts, boundaries and fuzzing are part of the suite, not an afterthought.",
    items: [
      {
        title: "Reverts, boundaries & rejecting recipients",
        body: "Suites cover every revert string and custom error, timestamp boundaries, double-claim and double-refund, constructor validation and recipients that reject Ether where the contract sends ETH.",
      },
      {
        title: "Fuzz tests at 256 runs",
        body: "CrowdFund runs four fuzz functions at 256 runs each (launch, pledge, unpledge, refund); English Auction runs a fuzz function at 256 iterations.",
        projects: ["CrowdFund", "English Auction"],
      },
      {
        title: "Coverage analysis",
        body: "Line coverage is 100% on all eight tested personal contract repos, plus EduFlow's CertificateRegistry. Token Vesting branches are 87.5% (7/8). The UUPS proxy repo has no automated tests yet.",
      },
      {
        title: "Frontend math tests",
        body: "Token Vesting mirrors its vesting formula in BigInt and covers pre-start, cliff, interval, end and released-subtraction cases with 14 Vitest tests.",
        projects: ["Token Vesting"],
      },
    ],
  },
  {
    index: "C",
    title: "Backend & operations",
    intro: "EduFlow is a team repository; the security work below is verified in its code.",
    items: [
      {
        title: "Password hashing & JWT",
        body: "EduFlow hashes passwords with bcrypt at cost 12. Access tokens are HS256 JWTs verified with WithValidMethods and a required expiration.",
        projects: ["EduFlow"],
      },
      {
        title: "Rotating refresh tokens",
        body: "Refresh tokens are 32 random bytes, stored only as SHA-256 hashes and rotated on every use. Reuse of an old token revokes all sessions for that user.",
        projects: ["EduFlow"],
      },
      {
        title: "Rate limiting & RBAC",
        body: "Per-IP token-bucket limiters guard login (1 req/sec sustained, burst 20), refresh (1 per 500ms, burst 30) and certificate verification (1 per 200ms, burst 60). Role checks go through RequireRoles and IsAdmin.",
        projects: ["EduFlow"],
      },
      {
        title: "Integration tests on real PostgreSQL",
        body: "EduFlow has 98 Go test functions across 28 test files. HTTP integration tests clone a migrated PostgreSQL database per test when TEST_DATABASE_URL is set; without it, those tests skip.",
        projects: ["EduFlow"],
      },
      {
        title: "Deployment hygiene",
        body: "Foundry deployments use a keystore account (--account) instead of a raw private key. Secrets stay out of Git, and contract source is verified on Etherscan, Blockscout and Sourcify.",
      },
    ],
  },
];

export const limitations: string[] = [
  "Tests and coverage are not a security audit. Every contract here is a testnet or educational build.",
  "CrowdFund, English Auction and Token Vesting use checks-effects-interactions, but CrowdFund has no SafeERC20 or reentrancy guard, and Token Vesting's branch coverage is 87.5% (7/8).",
  "Three Key Vault has no finalized state and Three Key Vault and Tokenized Vault have no reentrancy guard; re-calling resolveDispute only reverts today because the balance is zero.",
  "Tokenized Vault leaves raw token transfer returns unchecked and inherits the first-depositor inflation caveat. HassanNFT has an open mint with no access control.",
  "The UUPS proxy has no automated tests yet. Sepolia deployments are not audited and hold no real funds.",
  "EduFlow integration tests skip when TEST_DATABASE_URL is unset. Foundry coverage disables the optimizer and viaIR, so coverage figures are a signal rather than a guarantee.",
];

export const malwareAnalysis = {
  title: "Malicious code analysis: a fake SVG that was a remote-code loader",
  summary:
    "A take-home “job opportunity” shipped a next.config.js that required two SVG files. One SVG was actually JavaScript: it decoded a base64 payload, fetched a script from a bare IP address and passed it to eval(). I inspected it in a read-only, throwaway GitHub Codespace with network restrictions, did not execute the payload, and published a teardown.",
  takeaway:
    "The same habit applies to smart contracts: read what will actually run, in an environment where running it is safe. No sample or code from that file is reproduced here.",
  href: "https://lnkd.in/p/ehAExBXb",
  linkLabel: "Read the write-up on LinkedIn",
};
