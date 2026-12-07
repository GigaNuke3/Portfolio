"use client";

import { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Minimizes the framed record it sits in down to its catalogue: the frame's folds collapse on data-minimized.
export default function MinimizeToggle({ name }: { name: string }) {
  const [open, setOpen] = useState(true);

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    e.currentTarget.closest("article")?.toggleAttribute("data-minimized", open);
    setOpen(!open);
    // every room below just moved: re-measure the scroll reveals once the fold has settled
    setTimeout(() => ScrollTrigger.refresh(), 600);
  }

  // sits on the frame's top border, opposite the hang tag
  return (
    <button
      type="button"
      data-minimize
      aria-expanded={open}
      onClick={toggle}
      data-cursor={open ? "Minimize" : "Expand"}
      className="absolute -top-4 right-5 inline-flex h-8 min-w-8 items-center justify-center gap-2 border-2 border-ink bg-plaster px-2 font-mono text-[10px] uppercase tracking-[0.25em] hover:bg-ink hover:text-plaster sm:right-8"
    >
      <span className="sr-only sm:not-sr-only">{open ? "Minimize" : "Expand"}</span>
      <span className="sr-only"> the {name} record</span>
      <span aria-hidden className="text-base leading-none">
        {open ? "−" : "+"}
      </span>
    </button>
  );
}
