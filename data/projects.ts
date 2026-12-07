import type { StaticImageData } from "next/image";
import axie01 from "@/assets/projects/axie-flash/01-home.jpg";
import axie02 from "@/assets/projects/axie-flash/02-create.jpg";
import axie03 from "@/assets/projects/axie-flash/03-library.jpg";
import axie04 from "@/assets/projects/axie-flash/04-profile.jpg";
import axie05 from "@/assets/projects/axie-flash/05-gameplay.jpg";
import callama from "@/assets/projects/callama.jpg";
import lmis from "@/assets/projects/lmis.jpg";

export type Project = {
  slug: string;
  year: string;
  status: string;
  title: string;
  kind: string;
  description: string;
  stack: string[];
  image: StaticImageData;
  link: string;
};

export type FeaturedProject = {
  slug: string;
  year: string;
  status: string;
  index: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  techStack: string[];
  images: StaticImageData[];
  link: string;
};

export const featuredProject: FeaturedProject = {
  slug: "axie-flash",
  year: "2026",
  status: "In development",
  index: "01",
  category: "Mobile Application · AI",
  title: "Axie Flash",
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
  techStack: ["Kotlin", "Jetpack Compose", "Material 3", "Laravel", "MySQL", "DeepSeek API"],
  images: [axie01, axie02, axie03, axie04, axie05],
  link: "#",
};

export const projects: Project[] = [
  {
    slug: "callama",
    year: "2026",
    status: "Shipped — Windows installer",
    title: "Callama",
    kind: "Offline AI Desktop Application",
    description: "Offline/local AI desktop application built around Ollama.",
    stack: ["Electron", "Ollama", "SQLite", "Local LLMs"],
    image: callama,
    link: "#",
  },
  {
    slug: "e-lib",
    year: "2026",
    status: "Live — e-librari.online",
    title: "E-LIB",
    kind: "Library Management Information System",
    description: "A library management system with appointment functionality.",
    stack: ["PHP", "MySQL"],
    image: lmis,
    link: "https://e-librari.online",
  },
];
