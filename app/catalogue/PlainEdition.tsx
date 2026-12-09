import { artist } from "@/data/artist";
import { experience } from "@/data/experience";
import { works } from "@/data/projects";
import { skillCategories } from "@/data/skills";

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// The catalogue on paper: a plain, single-column résumé an applicant-tracking system can read.
// Styled in globals.css (.plain-edition) — Arial, 10pt, black on white.
export default function PlainEdition({ className = "" }: { className?: string }) {
  const practice = experience.filter((e) => e.type === "experience");
  const study = experience.filter((e) => e.type === "education");
  const certificates = [...new Set(experience.flatMap((e) => (e.certificate ? [e.certificate.caption] : [])))];

  return (
    <article className={`plain-edition ${className}`}>
      <header>
        <h1>{artist.name}</h1>
        <p className="plain-title">{artist.title}</p>
        <p>
          {artist.location} · <a href={`mailto:${artist.email}`}>{artist.email}</a> ·{" "}
          <a href={`tel:${artist.phone.replace(/\s/g, "")}`}>{artist.phone}</a> ·{" "}
          <a href={artist.linkedin}>{bare(artist.linkedin)}</a> · <a href={artist.github}>{bare(artist.github)}</a> ·{" "}
          <a href={artist.site}>{bare(artist.site)}</a>
        </p>
      </header>

      <section>
        <h2>Summary</h2>
        <p>{artist.summary}</p>
      </section>

      <section>
        <h2>Experience</h2>
        {practice.map((e) => (
          <div key={e.accession} className="plain-entry">
            <h3>
              {e.role} — {e.org}
            </h3>
            <p>{e.period}</p>
            {e.bullets && (
              <ul>
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      <section>
        <h2>Projects</h2>
        {works.map((w) => (
          <div key={w.slug} className="plain-entry">
            <h3>
              {w.title} — {w.kind}
            </h3>
            <p>{[w.year, w.status, w.stack.join(", ")].join(" · ")}</p>
            <ul>
              {w.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Skills</h2>
        {skillCategories.map((c) => (
          <p key={c.code}>
            <strong>{c.category}:</strong> {c.items.map((s) => s.name).join(", ")}
          </p>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        {study.map((e) => (
          <div key={e.accession} className="plain-entry">
            <h3>
              {e.role} — {e.org}
            </h3>
            <p>{e.period}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Certifications</h2>
        <ul>
          {certificates.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
