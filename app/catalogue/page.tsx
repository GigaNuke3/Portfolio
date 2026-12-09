import type { Metadata } from "next";
import { artist } from "@/data/artist";
import MuseumEdition from "./MuseumEdition";
import PlainEdition from "./PlainEdition";

// The title doubles as the browser's suggested file name when the catalogue is saved as a PDF.
export const metadata: Metadata = {
  title: `${artist.name} — Résumé`,
  description: "The Eco Collection's exhibition catalogue: experience, works and skills. Print it for a plain résumé.",
};

// On screen, the museum's catalogue; on paper, a plain résumé made from the same records.
export default function Catalogue() {
  return (
    <>
      <MuseumEdition className="print:hidden" />
      <PlainEdition className="hidden print:block" />
    </>
  );
}
