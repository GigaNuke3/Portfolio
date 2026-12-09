import type { Project } from "@/data/projects";
import WallLabel from "@/components/WallLabel";
import Record from "@/components/Record";
import Examine from "@/components/Examine";

// A work as Room III shows it, featured or not: its wall label, its record (status, and a link only where
// a real one exists), and its highlights folded under Examine.
export default function WorkRecord({ work, size = "md" }: { work: Project; size?: "lg" | "md" }) {
  const rows: [string, React.ReactNode][] = [["Status", work.status]];
  if (work.link) {
    rows.push([
      "Links",
      <a key="l" href={work.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:no-underline">
        {work.link.replace(/^https?:\/\//, "")} ↗
      </a>,
    ]);
  }

  return (
    <>
      <WallLabel
        number={work.accession}
        title={work.title}
        object={`${work.kind} · ${work.year}`}
        medium={work.stack.join(" · ")}
        size={size}
      >
        {work.description}
      </WallLabel>
      <div className="mt-6">
        <Record rows={rows} />
      </div>
      <Examine>
        <ul className={`grid gap-y-1 pb-2 text-sm ${size === "lg" ? "gap-x-8 sm:grid-cols-2" : ""}`}>
          {work.highlights.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden>•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Examine>
    </>
  );
}
