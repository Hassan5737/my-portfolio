export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  current?: boolean;
  points: string[];
}

export interface EducationItem {
  institution: string;
  detail: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  href: string;
  note: string;
}

export const experience: ExperienceItem[] = [
  {
    role: "Coding Instructor",
    org: "Al-Tarooti Center",
    period: "May 2026 — Present",
    current: true,
    points: [
      "Teach programming fundamentals and Baccalaureate programming.",
      "Designed a seven-lecture C++ fundamentals course.",
      "Trained students entering computer science faculties.",
    ],
  },
  {
    role: "Go Blockchain Developer Trainee",
    org: "Digital Egypt Pioneers Program (DEPI)",
    period: "Jul 2026 — Present",
    current: true,
    points: ["Go and blockchain track of the Digital Egypt Pioneers Program."],
  },
  {
    role: "Software Tester Track",
    org: "Digital Egypt Pioneers Program (DEPI)",
    period: "Jun 2025 — Dec 2025",
    points: ["Software testing track, June to December 2025."],
  },
  {
    role: "Internship",
    org: "Information Technology Institute (ITI)",
    period: "Sep 2024 — Dec 2024",
    points: [],
  },
  {
    role: "Freelance Developer",
    org: "Companies in Egypt and the Gulf",
    period: "Freelance",
    points: ["Freelance software development with companies in Egypt and the Gulf."],
  },
];

export const education: EducationItem[] = [
  {
    institution: "Zagazig University",
    detail: "Faculty of Education, STEM Department",
  },
];

export const certifications: Certification[] = [
  {
    name: "CS50x",
    issuer: "Harvard University",
    year: "2025",
    href: "https://cs50.harvard.edu/certificates/9f04a772-e46c-4f8a-acae-a269f8b83be5",
    note: "Ten problem sets and one final project.",
  },
];
