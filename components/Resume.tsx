import { experience, type Experience } from "@/data/experience";
import RoomLabel from "@/components/RoomLabel";
import Examine from "@/components/Examine";
import CobaltMark from "@/components/CobaltMark";
import Examination from "@/components/Examination";

function Catalogue({ item }: { item: Experience }) {
  return (
    <>
      <p className="font-mono text-[10px] tracking-[0.3em] text-ink/50 md:absolute md:right-0 md:top-0">
        {item.accession}
      </p>
      <dl className="mt-2 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[12rem_minmax(0,1fr)] md:mt-0">
        <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60">Role</dt>
        <dd className="font-display text-lg uppercase leading-tight">{item.role}</dd>
        <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60">Institution</dt>
        <dd>{item.org}</dd>
        <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60">Period</dt>
        <dd>{item.period}</dd>
        <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60">Technological Period</dt>
        <dd className="font-mono text-xs uppercase tracking-[0.15em]">{item.tech}</dd>
      </dl>
    </>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5 pb-2 text-sm">
      {items.map((bullet) => (
        <li key={bullet} className="flex gap-2">
          <span aria-hidden>●</span>
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  );
}

// A current role hangs framed on the wall, tagged as the collection's newest piece, with its examination.
function Acquisition({ item }: { item: Experience }) {
  return (
    <article id={item.id} className="reveal brutal-shadow relative mb-14 mt-8 scroll-mt-32 border-4 border-ink p-6 pt-10 sm:p-10">
      <svg
        viewBox="0 0 210 36"
        role="img"
        aria-label="New acquisition"
        className="absolute -top-[18px] left-5 w-48 -rotate-2 sm:left-8 sm:w-56"
      >
        <path d="M18 1H209V35H18L1 18Z" fill="var(--ink)" />
        <circle cx="19" cy="18" r="4" fill="var(--plaster)" />
        <text x="118" y="23" textAnchor="middle" fill="var(--plaster)" className="font-mono text-[12px] uppercase tracking-[0.3em]">
          New Acquisition
        </text>
      </svg>

      <div className="grid gap-6 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
        <div className="flex items-center gap-5 md:block">
          <CobaltMark className="w-20 sm:w-24" />
          <p className="font-display text-5xl leading-none tracking-tight sm:text-6xl md:mt-6">{item.mark}</p>
        </div>
        <div className="relative">
          <Catalogue item={item} />
          {item.bullets && (
            <div className="mt-6">
              <Bullets items={item.bullets} />
            </div>
          )}
        </div>
      </div>

      <Examination />
    </article>
  );
}

function Ledger({ items }: { items: Experience[] }) {
  return (
    <ol className="border-b-2 border-ink">
      {items.map((item) => (
        <li
          key={item.accession}
          className="reveal grid gap-4 border-t-2 border-ink py-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10"
        >
          <p className="font-display text-5xl leading-none tracking-tight sm:text-6xl">{item.mark}</p>

          <div className="relative">
            <Catalogue item={item} />

            {item.summary && <p className="mt-4 text-sm">{item.summary}</p>}
            {item.bullets && (
              <Examine label="Read the record" closeLabel="Close the record" cursor="Read">
                <Bullets items={item.bullets} />
              </Examine>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Resume() {
  const work = experience.filter((item) => item.type === "experience");
  const current = work.filter((item) => item.current);
  const past = work.filter((item) => !item.current);
  const education = experience.filter((item) => item.type === "education");

  return (
    <section
      id="experience"
      data-room="IV"
      data-room-name="The Archive"
      data-sketch="<Resume />"
      className="relative border-b-4 border-ink px-6 py-24 sm:px-12 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <RoomLabel room="IV" name="The Archive" />
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-4xl uppercase tracking-tight sm:text-6xl">The Archive</h2>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.3em]">Experience · Education</p>
          </div>
          <a
            href="/resume.pdf"
            download
            className="border-4 border-ink bg-ink px-4 py-2 font-mono text-sm uppercase tracking-wide text-plaster hover:bg-plaster hover:text-ink"
          >
            Download Resume
          </a>
        </div>

        <h3 className="reveal mt-14 mb-4 font-mono text-xs uppercase tracking-[0.3em] text-ink/60">
          Records of Practice
        </h3>
        {current.map((item) => (
          <Acquisition key={item.accession} item={item} />
        ))}
        <Ledger items={past} />

        <h3 className="reveal mt-16 mb-4 font-mono text-xs uppercase tracking-[0.3em] text-ink/60">
          Records of Study
        </h3>
        <Ledger items={education} />
      </div>
    </section>
  );
}
