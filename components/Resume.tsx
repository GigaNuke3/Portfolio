import Image from "next/image";
import { experience, type Experience } from "@/data/experience";
import RoomLabel from "@/components/RoomLabel";
import Examine from "@/components/Examine";
import Examination from "@/components/Examination";
import MinimizeToggle from "@/components/MinimizeToggle";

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

// A museum hang tag that grows with its label (12px mono letters plus 0.3em tracking ≈ 10.8 units each).
// On the narrowest phones a long tag shrinks to leave the minimize toggle its corner.
function HangTag({ label }: { label: string }) {
  const w = Math.round(48 + label.length * 10.8);
  return (
    <svg
      viewBox={`0 0 ${w} 36`}
      role="img"
      aria-label={label}
      style={{ "--tag": w } as React.CSSProperties}
      className="absolute -top-[18px] left-5 w-[min(calc(var(--tag)*0.914px),calc(100%_-_5rem))] -rotate-2 sm:left-8 sm:w-[calc(var(--tag)*1.067px)]"
    >
      <path d={`M18 1H${w - 1}V35H18L1 18Z`} fill="var(--ink)" />
      <circle cx="19" cy="18" r="4" fill="var(--plaster)" />
      <text x={(w + 26) / 2} y="23" textAnchor="middle" fill="var(--plaster)" className="font-mono text-[12px] uppercase tracking-[0.3em]">
        {label}
      </text>
    </svg>
  );
}

// Folds away while its frame is minimized: grid rows 1fr → 0fr animate to and from the content's height.
function Fold({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-rows-[1fr] transition-[grid-template-rows,visibility] duration-500 ease-out group-data-[minimized]/frame:invisible group-data-[minimized]/frame:grid-rows-[0fr] motion-reduce:transition-none">
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

// The certificate a role left behind, hung with its record as provenance; it opens full size.
function Provenance({ certificate }: { certificate: NonNullable<Experience["certificate"]> }) {
  return (
    <figure data-sketch="<Provenance />" className="relative mt-10 border-t-2 border-ink pt-8">
      <h4 className="font-display text-2xl uppercase tracking-tight">Provenance</h4>
      <a href={certificate.image.src} target="_blank" data-cursor="View" className="mt-6 block max-w-xl">
        <Image
          src={certificate.image}
          alt={certificate.alt}
          sizes="(min-width: 640px) 36rem, 90vw"
          placeholder="blur"
          className="h-auto w-full border-2 border-ink"
        />
      </a>
      <figcaption className="mt-3 max-w-xl text-sm">{certificate.caption}</figcaption>
    </figure>
  );
}

// Work records hang framed under their maker's mark: the current role as the newest acquisition,
// past roles from the permanent collection. Minimized, a frame keeps only its one-line caption.
function Acquisition({ item }: { item: Experience }) {
  const specimen =
    item.id === "acquisition-cobalt" ? <Examination /> : item.certificate && <Provenance certificate={item.certificate} />;

  return (
    <article id={item.id} className="group/frame reveal brutal-shadow relative mb-14 mt-8 scroll-mt-32 border-4 border-ink p-6 pt-10 sm:p-10">
      <HangTag label={item.current ? "New Acquisition" : "Permanent Collection"} />
      <MinimizeToggle name={item.logo?.name ?? item.role} />

      <div className="hidden items-center gap-4 group-data-[minimized]/frame:flex">
        {item.logo && <Image src={item.logo.image} alt="" className="h-10 w-auto sm:h-12" />}
        <div className="min-w-0">
          <p className="font-display text-lg uppercase leading-tight">{item.role}</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60">
            {item.org.split(" · ")[0]} · {item.period}
          </p>
        </div>
      </div>

      <Fold>
        <div className="grid gap-6 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
          <div className="flex items-center gap-5 md:block">
            {item.logo && <Image src={item.logo.image} alt={item.logo.name} className="h-20 w-auto sm:h-24" />}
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
        {specimen}
      </Fold>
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
        {work.map((item) => (
          <Acquisition key={item.accession} item={item} />
        ))}

        <h3 className="reveal mt-16 mb-4 font-mono text-xs uppercase tracking-[0.3em] text-ink/60">
          Records of Study
        </h3>
        <Ledger items={education} />
      </div>
    </section>
  );
}
