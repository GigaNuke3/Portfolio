"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// An illustrative grading run: a model's confident answer meets a strict rubric.
// Not Cobalt material: it shows the shape of the work, using this exhibition's own fresco.
const RUBRIC = [
  { pass: true, text: <>Identifies <em>The Creation of Adam</em> by Michelangelo</> },
  { pass: true, text: <>Notes the pixel sprite in place of God</> },
  { pass: false, text: <>Makes no unsupported claims — the ceiling dates to <span className="whitespace-nowrap">1508–1512</span>, not 1498</> },
];
const STEP_MS = 650;
const VERDICT = RUBRIC.length + 1; // the step at which the stamp lands

const label = "font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60";

function Mark({ pass, on }: { pass: boolean; on: boolean }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="mt-0.5 size-5 shrink-0 border-2 border-ink">
      {/* pathLength 1 lets one dash draw the stroke in, whatever its real length */}
      <path
        d={pass ? "M3.5 8.5l3 3 6-7" : "M4 4l8 8M12 4l-8 8"}
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={on ? 0 : 1}
        fill="none"
        stroke={pass ? "var(--ink)" : "#C8102E"}
        strokeWidth={2.5}
        className="transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none"
      />
    </svg>
  );
}

export default function Examination() {
  const rootRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const [step, setStep] = useState(-1); // -1 = not yet run; n = n criteria graded; VERDICT = stamped

  const run = useCallback(() => {
    const pending = timers.current;
    pending.forEach(clearTimeout);
    pending.length = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(VERDICT);
      return;
    }
    setStep(0);
    for (let i = 1; i <= VERDICT; i++) pending.push(window.setTimeout(() => setStep(i), STEP_MS * i));
  }, []);

  // The console's `exam` walks here and fires museum:examine; grading starts once the visitor arrives.
  useEffect(() => {
    const pending = timers.current;
    let arrival: IntersectionObserver | undefined;
    const onExamine = () => {
      arrival?.disconnect();
      arrival = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          arrival?.disconnect();
          run();
        },
        { rootMargin: "0px 0px -35% 0px" },
      );
      if (rootRef.current) arrival.observe(rootRef.current);
    };
    window.addEventListener("museum:examine", onExamine);
    return () => {
      window.removeEventListener("museum:examine", onExamine);
      arrival?.disconnect();
      pending.forEach(clearTimeout);
    };
  }, [run]);

  const struck = step >= RUBRIC.length;
  const stamped = step >= VERDICT;
  const status =
    step < 0 ? "" : stamped ? "Graded 2 / 3 — fail. One invented date sinks a confident answer." : "Grading…";

  return (
    <div
      id="examination"
      ref={rootRef}
      data-sketch="<Examination />"
      className="relative mt-10 scroll-mt-32 border-t-2 border-ink pt-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h4 className="font-display text-2xl uppercase tracking-tight">The Examination</h4>
        <p className={label}>Illustrative specimen — not Cobalt material.</p>
      </div>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div>
          <p className={label}>Task</p>
          <p className="mt-2 font-display text-lg leading-snug">
            Which painting does the fresco at this exhibition&apos;s entrance parody, and what has replaced the
            figure of God?
          </p>

          <p className={`${label} mt-6`}>Model A answered</p>
          <blockquote className="relative mb-16 mt-2 border-l-4 border-ink pl-4 text-sm leading-relaxed md:mb-0">
            It parodies Michelangelo&apos;s <em>The Creation of Adam</em> on the Sistine Chapel ceiling. God has
            been replaced by a red pixel-art sprite reaching toward Adam&apos;s hand. The fresco was finished in{" "}
            <span className="relative whitespace-nowrap">
              1498
              <span
                aria-hidden
                className={`absolute -inset-x-1 top-1/2 h-[3px] -translate-y-1/2 origin-left bg-[#C8102E] transition-transform duration-300 motion-reduce:transition-none ${struck ? "scale-x-100" : "scale-x-0"}`}
              />
            </span>
            .
            {/* border colour needs "!": globals.css inks every border outside Tailwind's layers, which beats utilities */}
            <span
              aria-hidden
              className={`pointer-events-none absolute -bottom-14 right-0 z-10 md:-bottom-9 -rotate-[8deg] border-4 border-[#C8102E]! bg-plaster/80 px-3 py-0.5 font-display text-2xl uppercase tracking-wide text-[#C8102E] transition duration-200 ease-in motion-reduce:transition-none ${stamped ? "scale-100 opacity-100" : "scale-150 opacity-0"}`}
            >
              2 / 3 · Fail
            </span>
          </blockquote>
        </div>

        <div>
          <p className={label}>Rubric</p>
          <ol className="mt-3 space-y-3 text-sm">
            {RUBRIC.map((criterion, i) => (
              <li key={i} className="flex gap-3">
                <Mark pass={criterion.pass} on={step > i} />
                <span>
                  {step > i && <span className="sr-only">{criterion.pass ? "Met: " : "Not met: "}</span>}
                  {criterion.text}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={run}
              data-cursor="Grade"
              className="border-4 border-ink bg-ink px-4 py-2 font-mono text-sm uppercase tracking-wide text-plaster hover:bg-plaster hover:text-ink"
            >
              {step < 0 ? "Run the examination ▸" : "Run it again ↻"}
            </button>
            <p aria-live="polite" className="font-mono text-xs uppercase tracking-[0.15em]">
              {status}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-10 max-w-[62ch] border-l-4 border-ink pl-5 text-sm leading-relaxed">
        The job: write the exam, then write the answer key so strictly that a confident wrong answer can&apos;t
        slip through.
      </p>
    </div>
  );
}
