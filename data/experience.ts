import type { StaticImageData } from "next/image";
import cobalt from "@/assets/records/cobalt.svg";
import tesda from "@/assets/records/tesda.svg";
import salesforce from "@/assets/records/salesforce.svg";
import salesforceCertificate from "@/assets/records/salesforce-certificate.jpg";

export type Experience = {
  type: "experience" | "education";
  /** anchor for the record, e.g. the console's `open cobalt` */
  id?: string;
  /** the current role's frame is tagged "New Acquisition"; past roles hang as "Permanent Collection" */
  current?: boolean;
  /** the maker's mark a framed work record hangs under */
  logo?: { image: StaticImageData; name: string };
  /** shown with the record as its provenance */
  certificate?: { image: StaticImageData; alt: string; caption: string };
  mark: string;
  accession: string;
  role: string;
  org: string;
  period: string;
  tech: string;
  summary?: string;
  bullets?: string[];
};

// Newest first.
export const experience: Experience[] = [
  {
    type: "experience",
    id: "acquisition-cobalt",
    current: true,
    logo: { image: cobalt, name: "Cobalt" },
    mark: "2026",
    accession: "ACC. 2026-02",
    role: "AI Evaluation Task Author",
    org: "Cobalt · The Frontier AI Data Lab · Remote",
    period: "2026 – Present",
    tech: "Evaluation Design · Rubrics · Frontier Models",
    // DRAFT — Eco to confirm the wording matches the role.
    bullets: [
      "Author original evaluation tasks designed to test the reasoning of frontier AI models.",
      "Write precise grading rubrics and reference answers so model responses are scored consistently.",
      "Check each task against current models so it is challenging, unambiguous and fair.",
    ],
  },
  {
    type: "experience",
    id: "acquisition-tesda",
    logo: { image: tesda, name: "TESDA" },
    mark: "2026",
    accession: "ACC. 2026-01",
    role: "IT Support Intern",
    org: "TESDA Provincial Office · Oriental Mindoro, Philippines",
    period: "March 2026 – June 2026",
    tech: "IT Support · Troubleshooting · Documentation",
    bullets: [
      "Assisted with day-to-day office operations — client support, troubleshooting, reporting, and keeping inventory documentation up to date.",
      "Reviewed and processed accreditation and assessment paperwork in line with office procedures and accuracy requirements.",
      "Organized and tracked inventory, from toolkit distribution and labeling to general asset management.",
      "Troubleshot and fixed printer, scanner, and basic network issues to keep the office running without interruption.",
    ],
  },
  {
    type: "experience",
    id: "acquisition-salesforce",
    logo: { image: salesforce, name: "Salesforce" },
    certificate: {
      image: salesforceCertificate,
      alt: "Certificate of Completion from SmartBridge for the Salesforce Supported Virtual Internship Program 2025 – Philippines, awarded to Gorospe Edil Con Lolong and issued 9 January 2026.",
      caption: "Certificate of Completion — Salesforce Supported Virtual Internship Program 2025, Philippines. Issued 9 January 2026 by SmartBridge.",
    },
    mark: "2025",
    accession: "ACC. 2025-01",
    role: "Salesforce Virtual Intern",
    org: "SmartBridge · Remote",
    period: "September 2025 – December 2025",
    tech: "CRM · Apex · LWC · Declarative Automation",
    bullets: [
      "Completed an 8-week Salesforce virtual internship covering CRM fundamentals, platform development, and system configuration.",
      "Built hands-on experience with data & security modeling, declarative automation, Apex, Lightning Web Components (LWC), and Visualforce.",
      "Built and configured Salesforce components, applying automation, security, and CRM best practices throughout.",
      "Wrapped up with a capstone project combining Salesforce automation, security, and CRM solutions to solve a real-world business scenario.",
    ],
  },
  {
    type: "education",
    mark: "BSIT",
    accession: "ACC. EDU-01",
    role: "Bachelor of Science in Information Technology",
    org: "Polytechnic University of the Philippines · Bansud Campus, Oriental Mindoro",
    period: "Graduated 2026",
    tech: "Information Technology",
    summary: "BSIT graduate.",
  },
];
