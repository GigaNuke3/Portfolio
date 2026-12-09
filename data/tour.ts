// The guided tour: eight stops from the Artist to the Desk, each captioned from its room's own copy.
// Only a type import, so lib tests can load it.
import type { RoomId } from "./rooms";

export type Stop = { target: string; room: RoomId; title: string; caption: string };

export const stops: Stop[] = [
  {
    target: "#about",
    room: "about",
    title: "The Artist",
    caption: "I help small agencies and businesses stop doing reports and repetitive work by hand. I build AI tools that do it for them.",
  },
  {
    target: "#artifact-axie-flash",
    room: "projects",
    title: "Axie Flash",
    caption: "An Instagram-Stories-style swipe/timer flashcard game with AI-generated cards. Offline-first free play, a cloud AI premium tier, OCR scanning and document parsing.",
  },
  {
    target: "#artifact-callama",
    room: "projects",
    title: "Callama",
    caption: "A local AI assistant with subject-based memory that runs local models, so private data never leaves the machine. Shipped as a Windows installer.",
  },
  {
    target: "#artifact-e-lib",
    room: "projects",
    title: "E-LIB",
    caption: "A live library management system with appointments, automated fines, SMS and email notifications, and Excel reporting. Built in native PHP and MySQL, in production on Hostinger.",
  },
  {
    target: "#acquisition-cobalt",
    room: "experience",
    title: "Cobalt and The Examination",
    caption: "Now: AI Evaluation Task Author at Cobalt. Run the examination below — an illustrative specimen, not Cobalt material — and watch the rubric grade Model A.",
  },
  {
    target: "#skills",
    room: "skills",
    title: "The Collection",
    caption: "My skills, catalogued. Hover or select one to read what it is, how I use it, and where it appears in the works.",
  },
  {
    target: "#services",
    room: "services",
    title: "Commissions",
    caption: "Work open for commission: each notice describes what I can build for you, and “Commission this” starts your note at the Desk.",
  },
  {
    target: "#contact",
    room: "contact",
    title: "The Desk",
    caption: "Leave a note, or take the catalogue: every record, work and specimen in one booklet. Print it for a plain résumé.",
  },
];
