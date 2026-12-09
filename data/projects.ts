import type { StaticImageData } from "next/image";
import axie01 from "@/assets/projects/axie-flash/01-home.jpg";
import axie02 from "@/assets/projects/axie-flash/02-create.jpg";
import axie03 from "@/assets/projects/axie-flash/03-library.jpg";
import axie04 from "@/assets/projects/axie-flash/04-profile.jpg";
import axie05 from "@/assets/projects/axie-flash/05-gameplay.jpg";
import callama from "@/assets/projects/callama.jpg";
import lmis from "@/assets/projects/lmis.jpg";

// The works on display. Room III hangs them, Room II points to them, the console lists them and the
// catalogue prints them: each is described here once. `link` is a real, public link or nothing.
export type Project = {
  slug: string;
  accession: string;
  year: string;
  status: string;
  title: string;
  kind: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: StaticImageData;
  link?: string;
};

export const featuredProject: Project & { images: StaticImageData[] } = {
  slug: "axie-flash",
  accession: "ACC. 2026-03",
  year: "2026",
  status: "In development",
  title: "Axie Flash",
  kind: "Mobile Application · AI",
  description:
    "An Instagram-Stories-style swipe/timer flashcard game with AI-generated cards.",
  highlights: [
    "AI-generated flashcards",
    "Offline-first free play",
    "Cloud AI premium tier",
    "OCR scanning",
    "Document parsing",
    "Local question bank",
  ],
  stack: ["Kotlin", "Jetpack Compose", "Material 3", "Laravel", "MySQL", "DeepSeek API"],
  image: axie01,
  images: [axie01, axie02, axie03, axie04, axie05],
};

export const projects: Project[] = [
  {
    slug: "callama",
    accession: "ACC. 2026-04",
    year: "2026",
    status: "Shipped — Windows installer",
    title: "Callama",
    kind: "Offline AI Desktop Assistant",
    description:
      "A local AI assistant with subject-based memory that runs local models, so private data never leaves the machine.",
    highlights: [
      "Built an offline-first Electron desktop app integrating local LLMs via Ollama, including a full memory/RAG system using nomic-embed-text embeddings and cosine-similarity retrieval scoped across chat topics.",
      "Diagnosed and fixed 5+ production-grade concurrency and context-window bugs (race conditions in shared chat memory, token-budget overflow) using systematic diagnostic logging rather than guesswork.",
      "Packaged and shipped a working Windows installer (electron-builder/NSIS) with automated Ollama installation.",
    ],
    stack: ["Electron", "Ollama", "SQLite", "Local LLMs"],
    image: callama,
  },
  {
    slug: "e-lib",
    accession: "ACC. 2026-05",
    year: "2026",
    status: "Live — e-librari.online",
    title: "E-LIB",
    kind: "Library Management Information System",
    description:
      "A live library management system with appointments, automated fines, SMS and email notifications, and Excel reporting.",
    highlights: [
      "Developed and deployed a full-stack Library Management Information System in native PHP/MySQL, live in production on Hostinger.",
      "Built an admin-only document storage and archiving module with database-backed uploads and automated Excel-export reporting.",
      "Authored complete end-user documentation (35 appendices) for formal capstone submission.",
    ],
    stack: ["PHP", "MySQL"],
    image: lmis,
    link: "https://e-librari.online",
  },
];

export const works: Project[] = [featuredProject, ...projects];
