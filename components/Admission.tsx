"use client";

import { useEffect, useRef, useState } from "react";
import Sprite from "@/components/Sprite";

// The admission ticket covers the entrance while its opening frame loads, then tears.
// It can never trap a visitor: CSS hides it on a revisit in this tab (data-admitted, set before
// paint) and under reduced motion, and a CSS failsafe takes it down at 3.2 s if JS never arrives.
const MIN_MS = 1200; // long enough to read the ticket
const DEADLINE_MS = 3000; // never hold the door longer than this
const CELLS = 10;

type Phase = "waiting" | "stamped" | "torn" | "gone";

const fineprint = "font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60";

export default function Admission() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const stubNumberRef = useRef<HTMLSpanElement>(null);
  const [filled, setFilled] = useState(0);
  const [phase, setPhase] = useState<Phase>("waiting");

  useEffect(() => {
    const root = document.documentElement;
    const overlay = overlayRef.current;
    if (!overlay || root.hasAttribute("data-admitted")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const admit = () => {
      try {
        sessionStorage.setItem("admitted", "1");
      } catch {}
    };
    // The ticket's age is its failsafe animation's clock: right on first load and on a client-side return.
    const age = Number(overlay.getAnimations()[0]?.currentTime ?? performance.now());
    if (age >= DEADLINE_MS) return admit(); // JS arrived late: the failsafe is already letting them in
    const start = performance.now() - age;

    // The date and number belong to this visitor, so they are written in after hydration.
    const number = String(Math.floor(Math.random() * 1e6)).padStart(6, "0");
    dateRef.current!.textContent = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" })
      .format(new Date())
      .toUpperCase();
    numberRef.current!.textContent = number;
    stubNumberRef.current!.textContent = number;

    const timers: number[] = [];
    let poll = 0;
    let leaving = false;

    // Hold the page still while the ticket is up; Enter, Space or Esc walks straight in.
    const hold = (e: Event) => {
      e.preventDefault();
      e.stopPropagation(); // capture phase on window: Lenis and the page's own key listeners never see it
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      hold(e);
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") leave();
    };
    const unlock = () => {
      window.removeEventListener("wheel", hold, true);
      window.removeEventListener("touchmove", hold, true);
      window.removeEventListener("keydown", onKey, true);
    };

    function leave() {
      if (leaving) return;
      leaving = true;
      clearInterval(poll);
      setFilled(CELLS);
      setPhase("stamped");
      timers.push(
        window.setTimeout(() => {
          unlock();
          setPhase("torn");
        }, 450),
      );
      timers.push(
        window.setTimeout(() => {
          admit();
          root.setAttribute("data-admitted", "");
          setPhase("gone");
        }, 1150),
      );
    }

    let decoded = false;
    const critical = [...document.querySelectorAll<HTMLImageElement>("img[data-critical]")];
    Promise.all(critical.map((img) => img.decode().catch(() => {}))).then(() => {
      decoded = true;
    });

    window.addEventListener("wheel", hold, { capture: true, passive: false });
    window.addEventListener("touchmove", hold, { capture: true, passive: false });
    window.addEventListener("keydown", onKey, true);
    overlay.addEventListener("click", leave);
    poll = window.setInterval(() => {
      const t = performance.now() - start;
      setFilled(decoded ? CELLS : Math.min(CELLS - 1, Math.floor((t / DEADLINE_MS) * CELLS)));
      if ((decoded && t >= MIN_MS) || t >= DEADLINE_MS) leave();
    }, 100);
    // Last, so anything throwing above leaves the CSS failsafe armed.
    overlay.setAttribute("data-live", "");

    return () => {
      unlock();
      clearInterval(poll);
      timers.forEach(clearTimeout);
      overlay.removeEventListener("click", leave);
    };
  }, []);

  if (phase === "gone") return null;
  const stamped = phase !== "waiting";
  const torn = phase === "torn";

  return (
    <div
      ref={overlayRef}
      aria-hidden
      className={`admission fixed inset-0 z-[99] flex cursor-pointer items-center justify-center bg-plaster px-4 text-ink transition-opacity delay-200 duration-500 ${torn ? "opacity-0" : ""}`}
    >
      <div className="flex w-full max-w-[34rem]">
        <div
          className={`brutal-shadow relative min-w-0 flex-1 border-4 border-r-0 border-ink bg-plaster p-5 transition duration-700 ease-in sm:p-7 ${torn ? "-translate-x-[6%] -rotate-3" : ""}`}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.35em]">The Eco Collection</p>
          <p className="mt-3 font-display text-[clamp(2.25rem,11vw,3.5rem)] uppercase leading-[0.9] tracking-tight">
            Admit
            <br />
            One
          </p>
          <p className="mt-3 font-mono text-xs">Works of Edil Con L. Gorospe</p>
          <p className={`mt-4 flex flex-wrap gap-x-4 gap-y-1 ${fineprint}`}>
            <span ref={dateRef}>— — —</span>
            <span>
              No. <span ref={numberRef}>——————</span>
            </span>
          </p>

          <div className="mt-5 flex gap-1" aria-hidden>
            {Array.from({ length: CELLS }, (_, i) => (
              <span key={i} className={`h-2.5 flex-1 border-2 border-ink ${i < filled ? "bg-ink" : ""}`} />
            ))}
          </div>
          <p className={`mt-2 ${fineprint}`}>Opening the doors · tap to walk in</p>

          <svg
            viewBox="0 0 220 64"
            className={`pointer-events-none absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2 -rotate-12 transition duration-200 ease-in ${stamped ? "scale-100 opacity-100" : "scale-[1.8] opacity-0"}`}
          >
            <rect x="3" y="3" width="214" height="58" rx="6" fill="none" stroke="#C8102E" strokeWidth="5" />
            <rect x="10" y="10" width="200" height="44" rx="3" fill="none" stroke="#C8102E" strokeWidth="1.5" />
            <text x="111" y="44" textAnchor="middle" fill="#C8102E" className="font-display text-[31px] font-extrabold tracking-[0.12em]">
              ADMITTED
            </text>
          </svg>
        </div>

        {/* The stub, torn off along the perforation on the way in */}
        <div
          className={`brutal-shadow relative flex w-[30%] shrink-0 flex-col items-center justify-between gap-3 border-4 border-ink bg-plaster px-2 py-5 [border-left-style:dashed] transition duration-700 ease-in ${torn ? "translate-x-[45%] translate-y-[8%] rotate-[14deg]" : ""}`}
        >
          <Sprite className="w-10 sm:w-12" />
          <p className="font-display text-lg uppercase tracking-[0.2em] [writing-mode:vertical-rl] sm:text-xl">Admit One</p>
          <p className={`${fineprint} tracking-[0.1em]`}>
            <span ref={stubNumberRef}>——————</span>
          </p>
        </div>
      </div>
    </div>
  );
}
