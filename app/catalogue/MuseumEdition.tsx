import Link from "next/link";
import { artist } from "@/data/artist";
import { experience } from "@/data/experience";
import { works } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import WallLabel from "@/components/WallLabel";
import PrintButton from "@/components/PrintButton";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-1.5 text-sm">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden>●</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16 border-t-4 border-ink pt-6">
      <h2 className="font-display text-3xl uppercase tracking-tight sm:text-4xl">{title}</h2>
      <div className="mt-8 space-y-10">{children}</div>
    </section>
  );
}

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// The catalogue on screen: every record, work and specimen in one booklet, captioned like the museum.
export default function MuseumEdition({ className = "" }: { className?: string }) {
  const practice = experience.filter((e) => e.type === "experience");
  const study = experience.filter((e) => e.type === "education");
  const certificates = [...new Set(experience.flatMap((e) => (e.certificate ? [e.certificate.caption] : [])))];

  return (
    <main className={`mx-auto w-full max-w-3xl px-6 py-12 text-ink sm:px-12 sm:py-16 ${className}`}>
      <nav className="flex items-center justify-between gap-4 whitespace-nowrap font-mono text-xs uppercase tracking-[0.1em] sm:tracking-[0.2em]">
        <Link href="/" className="hover:underline">
          ← Back to the museum
        </Link>
        <PrintButton className="border-2 border-ink px-3 py-1 uppercase hover:bg-ink hover:text-plaster" />
      </nav>

      <header className="mt-12 border-4 border-ink p-8 text-center outline outline-1 outline-offset-[6px] outline-ink sm:p-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ink/60">The Eco Collection · Exhibition Catalogue</p>
        <h1 className="mt-6 font-display text-4xl uppercase tracking-tight sm:text-5xl">{artist.name}</h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.3em]">{artist.title}</p>
        <p className="mx-auto mt-6 max-w-[44ch] text-sm leading-relaxed">
          Every record, work and specimen in one booklet. Print it for a plain résumé.
        </p>
      </header>

      <Section title="The Artist">
        <div>
          <p className="max-w-[60ch] text-base leading-relaxed">{artist.summary}</p>
          <p className="mt-4 font-mono text-xs uppercase leading-relaxed tracking-[0.15em] text-ink/70">
            {artist.location} · <a href={`mailto:${artist.email}`} className="underline underline-offset-4">{artist.email}</a> ·{" "}
            <a href={artist.linkedin} className="underline underline-offset-4">{bare(artist.linkedin)}</a> ·{" "}
            <a href={artist.github} className="underline underline-offset-4">{bare(artist.github)}</a>
          </p>
        </div>
      </Section>

      <Section title="Records of Practice">
        {practice.map((e) => (
          <article key={e.accession}>
            <WallLabel number={e.accession} title={e.role} object={`${e.org} · ${e.period}`} medium={e.tech} />
            {e.bullets && <Bullets items={e.bullets} />}
          </article>
        ))}
      </Section>

      <Section title="The Works">
        {works.map((w) => (
          <article key={w.slug}>
            <WallLabel number={w.accession} title={w.title} object={`${w.kind} · ${w.year}`} medium={w.stack.join(" · ")}>
              {w.description}
            </WallLabel>
            <Bullets items={w.highlights} />
            {w.link && (
              <a href={w.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.2em] underline underline-offset-4">
                {bare(w.link)} ↗
              </a>
            )}
          </article>
        ))}
      </Section>

      <Section title="The Collection">
        <dl className="space-y-4 text-sm">
          {skillCategories.map((c) => (
            <div key={c.code} className="grid gap-1 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink/60">
                Drawer {c.code} · {c.category}
              </dt>
              <dd>{c.items.map((s) => s.name).join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Records of Study">
        {study.map((e) => (
          <WallLabel key={e.accession} number={e.accession} title={e.role} object={`${e.org} · ${e.period}`} medium={e.tech}>
            {e.summary}
          </WallLabel>
        ))}
      </Section>

      <Section title="Provenance">
        <ul className="space-y-3 text-sm">
          {certificates.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Section>

      <p className="mt-16 border-t-2 border-ink pt-6 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-ink/60">
        <Link href="/" className="hover:underline">
          ← Back to the museum
        </Link>
      </p>
    </main>
  );
}
