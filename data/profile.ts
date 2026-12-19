export type SocialKey = "github" | "linkedin" | "medium" | "leetcode" | "codewars" | "email";

export interface SocialLink {
  key: SocialKey;
  label: string;
  handle: string;
  href: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
  detail: string;
}

export interface SkillGroup {
  title: string;
  body: string;
}

export interface Bio {
  lead: string[];
  skillGroups: SkillGroup[];
  closing: string[];
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  heroLine: { lead: string; accent: string };
  heroIntro: string[];
  heroOpening: string;
  heroSupport: string;
  availability: string[];
  stats: Stat[];
  socials: SocialLink[];
  navLinks: NavLink[];
  bio: Bio;
}

export const profile: Profile = {
  name: "Hassan Ahmed Hassan",
  role: "Blockchain & Backend Software Engineer",
  location: "Egypt",
  email: "hasanhazem2016@gmail.com",
  heroLine: { lead: "Contracts that keep their", accent: "word." },
  heroIntro: [
    "I'm Hassan, a software engineer from Egypt. I write Solidity contracts for Ethereum and the Go and PostgreSQL services behind them.",
    "Most of my time goes on the parts that are easy to get wrong: what happens when funds move, who is allowed to call what, and what the tests actually prove. The work below runs on Ethereum's testnet with the source verified, so you can read it rather than take my word for it.",
    "I started out teaching programming at Al-Tarooti Center, then two Digital Egypt Pioneers Program tracks and an ITI internship, and now freelance work for companies in Egypt and the Gulf, alongside a STEM education degree at Zagazig University.",
  ],
  heroOpening:
    "I'm a Software Engineer focused on Backend Engineering and Blockchain & Web3.",
  heroSupport:
    "I write, test, and ship Solidity contracts on Ethereum — and the Go & PostgreSQL backends behind them.",
  availability: ["Full-time", "Freelance", "Remote", "On-site", "Open to relocation"],
  stats: [
    { value: "211", label: "Foundry tests passing", detail: "Across 9 contracts" },
    { value: "12", label: "Matched on Sourcify", detail: "Sepolia deployments" },
    { value: "100%", label: "Line coverage", detail: "On the 4 featured contracts" },
  ],
  socials: [
    {
      key: "github",
      label: "GitHub",
      handle: "Hassan5737",
      href: "https://github.com/Hassan5737",
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      handle: "hassan-ahmed-assad",
      href: "https://www.linkedin.com/in/hassan-ahmed-assad/",
    },
    {
      key: "medium",
      label: "Medium",
      handle: "@hasanhazem2016",
      href: "https://medium.com/@hasanhazem2016",
    },
    {
      key: "leetcode",
      label: "LeetCode",
      handle: "hassan5737",
      href: "https://leetcode.com/u/hassan5737/",
    },
    {
      key: "codewars",
      label: "Codewars",
      handle: "Hassan5737",
      href: "https://www.codewars.com/users/Hassan5737",
    },
    {
      key: "email",
      label: "Email",
      handle: "hasanhazem2016@gmail.com",
      href: "mailto:hasanhazem2016@gmail.com",
    },
  ],
  navLinks: [
    { label: "Work", href: "/#work" },
    { label: "Security", href: "/#security" },
    { label: "Writing", href: "/#writing" },
  ],
  bio: {
    lead: [
      "I'm a Software Engineer focused on Backend Engineering and Blockchain & Web3, with a strong interest in system design, software architecture, and building reliable, scalable systems.",
      "My approach to software engineering goes beyond making code work. I care about understanding how systems operate internally, designing maintainable architectures, solving complex problems, and building reliable software with performance, scalability, and long term maintainability in mind.",
      "I believe strong engineering comes from understanding fundamentals, making thoughtful design decisions, and knowing why a solution works, not just how to implement it. C++ plays an important role in my engineering foundation, but my focus extends beyond any single language or framework. I value the ability to apply core engineering principles across different technologies.",
    ],
    skillGroups: [
      {
        title: "Backend Engineering",
        body: "API design, server side development, REST and GraphQL, SQL and NoSQL databases, PostgreSQL, MongoDB, distributed systems, asynchronous processing, and system design.",
      },
      {
        title: "Blockchain & Web3",
        body: "Ethereum, Solidity, smart contract architecture, EVM, gas optimization, Foundry, Hardhat, Remix, OpenZeppelin, Ethers.js, Viem, Web3.js, JSON RPC, ERC20, ERC721, ERC1155, DeFi protocols, Layer 2 networks, and decentralized applications.",
      },
      {
        title: "Computer Science & Systems",
        body: "Data structures and algorithms, complexity analysis, problem solving, object oriented design, memory management, and systems programming.",
      },
    ],
    closing: [
      "Whether building backend services or smart contracts, I care about security, performance, testing, and the trade offs behind engineering decisions.",
      "My goal is to build meaningful software products through thoughtful design, solid engineering fundamentals, and solutions that solve real world problems.",
    ],
  },
};

export const emailHref = `mailto:${profile.email}`;

export function hireEmailHref(subject: string): string {
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;
}
