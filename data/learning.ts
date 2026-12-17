export interface LearningItem {
  name: string;
  tag: string;
  description: string;
  href: string;
  note?: string;
}

export const learningItems: LearningItem[] = [
  {
    name: "solidity-journey",
    tag: "Solidity",
    description: "A long-term archive of Solidity concepts, exercises and contract practice.",
    href: "https://github.com/Hassan5737/solidity-journey",
  },
  {
    name: "foundry-journey",
    tag: "Foundry",
    description: "Foundry notes, tests and experiments with forge, cast and anvil.",
    href: "https://github.com/Hassan5737/foundry-journey",
  },
  {
    name: "fullstack-dapp-journey",
    tag: "DApp",
    description: "Connecting React frontends, wallets and smart contracts end to end.",
    href: "https://github.com/Hassan5737/fullstack-dapp-journey",
  },
  {
    name: "my_stl",
    tag: "C++",
    description: "Reimplementing common C++ standard library utilities from scratch to understand their design.",
    href: "https://github.com/Hassan5737/my_stl",
  },
  {
    name: "cpp-oop-journey",
    tag: "C++",
    description: "Structured practice in C++ and object-oriented design.",
    href: "https://github.com/Hassan5737/cpp-oop-journey",
  },
  {
    name: "cpp-dsa-journey",
    tag: "C++",
    description: "A long-form data structures and algorithms learning roadmap in C++.",
    href: "https://github.com/Hassan5737/cpp-dsa-journey",
  },
  {
    name: "cpp-problem-solving-log",
    tag: "C++",
    description: "Ongoing C++ problem-solving practice across algorithms, logic and data structures.",
    href: "https://github.com/Hassan5737/cpp-problem-solving-log",
  },
  {
    name: "Fundamentals_Of_Programming_With_Cpp",
    tag: "C++",
    description: "Programming fundamentals exercises and examples in C++.",
    href: "https://github.com/Hassan5737/Fundamentals_Of_Programming_With_Cpp",
  },
  {
    name: "MovieTracker",
    tag: "Flask",
    description: "A Flask, PostgreSQL and SQLAlchemy app for organizing a personal movie collection.",
    href: "https://github.com/Hassan5737/MovieTracker",
    note: "Source only — no live demo.",
  },
];
