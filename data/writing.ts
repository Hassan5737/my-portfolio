export interface Article {
  title: string;
  date: string;
  dateISO: string;
  href: string;
  summary: string;
}

export const articles: Article[] = [
  {
    title: "Building a Freelance Marketplace Smart Contract with Solidity",
    date: "Oct 20, 2026",
    dateISO: "2026-10-20",
    href: "https://medium.com/@hasanhazem2016/building-a-freelance-marketplace-smart-contract-with-solidity-4be7dfdc935e",
    summary:
      "A walk through a Solidity freelance marketplace DApp: defining jobs, managing state transitions and handling escrow-based payments.",
  },
  {
    title: "Understanding Blockchain Identity & Wallets",
    date: "Sep 27, 2026",
    dateISO: "2026-09-27",
    href: "https://medium.com/@hasanhazem2016/understanding-blockchain-identity-wallets-16854dc3262e",
    summary:
      "How users interact with a blockchain: keys, signatures, wallets and transactions explained from the user's side of the stack.",
  },
  {
    title: "My First Week Exploring Blockchain and Web3",
    date: "Sep 21, 2026",
    dateISO: "2026-09-21",
    href: "https://medium.com/@hasanhazem2016/my-first-week-exploring-blockchain-and-web3-28bdd5086172",
    summary:
      "Notes from week one of a 90-day Blockchain and Web3 roadmap: what was studied, what clicked and what comes next.",
  },
];
