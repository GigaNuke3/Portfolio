import { skillCategories } from "@/data/skills";

// The ticker runs the Collection's specimens, each named once, at 1.25 s per name whatever their number.
const skills = [...new Set(skillCategories.flatMap((c) => c.items.map((s) => s.name)))];

export default function Skills() {
  return (
    <div className="overflow-hidden border-b-4 border-ink bg-plaster">
      <div className="flex w-max animate-marquee" style={{ animationDuration: `${skills.length * 1.25}s` }}>
        {[...skills, ...skills].map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="whitespace-nowrap border-r-2 border-ink px-5 py-2 font-mono text-xs uppercase tracking-widest text-ink"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
