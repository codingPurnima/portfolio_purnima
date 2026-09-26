import { ProfileInfo } from "@/types";

export const profile: ProfileInfo = {
  name: "Purnima Pandey",
  role: "Software Developer",
  headline:
    "Software developer building practical mobile and backend systems. Experienced in Flutter, FastAPI, PostgreSQL, and Firebase.",
  summary:
    "I focus on designing and delivering reliable software for real operational needs. My work spans building responsive cross-platform applications in Flutter, architecting clean REST APIs with FastAPI and Firebase, and structuring relational databases for data integrity.",
  location: "India",
  timezone: "IST (UTC+5:30)",
  status: "Available for engineering roles & select freelance projects",
  email: "purnimap3002@gmail.com",
  socials: [
    {
      label: "GitHub",
      url: "https://github.com/codingPurnima",
      handle: "codingPurnima",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/purnima-p-84b80b286/",
      handle: "/in/purnima-p-84b80b286/",
    },
    {
      label: "Email",
      url: "https://mail.google.com/mail/?view=cm&to=purnimap3002@gmail.com",
      handle: "purnimap3002@gmail.com",
    },
  ],
};

export const aboutPrinciples = [
  {
    title: "Pragmatic Architecture",
    description:
      "I prioritize maintainability and simplicity over over-engineering. Choosing boring, reliable technologies and structuring code cleanly delivers predictable, debuggable results.",
  },
  {
    title: "End-to-End Ownership",
    description:
      "From database schema constraints and API error contracts to UI state handling and mobile build signing, I take care of the entire lifecycle required to get software working in users' hands.",
  },
  {
    title: "Evidence-Based Verification",
    description:
      "Features should be verified against real boundary conditions. Whether handling concurrent slot booking collisions, network dropouts, or multi-role permission guards, robustness is built in by design.",
  },
];
