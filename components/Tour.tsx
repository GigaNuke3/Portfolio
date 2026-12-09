"use client";

import { useEffect, useRef, useState } from "react";
import { stops } from "@/data/tour";
import { room } from "@/data/rooms";
import { nextStop, tourKey } from "@/lib/tour";
import { walkTo } from "@/lib/scroll";

// uppercase on each action: buttons don't inherit text-transform
const action = "border-2 border-ink px-3 py-1.5 uppercase hover:bg-ink hover:text-plaster disabled:pointer-events-none disabled:opacity-40";

// The guided tour: eight stops from the Artist to the Desk, at the visitor's pace. "museum:tour" starts it
// (header, map, guide, console); the arrows step through it; Esc, a scroll key or scrolling away ends it.
export default function Tour() {
  const [index, setIndex] = useState<number | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touring = index !== null;

  useEffect(() => {
    function start() {
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setIndex(0);
    }
    window.addEventListener("museum:tour", start);
    return () => window.removeEventListener("museum:tour", start);
  }, []);

  // Each stop: walk there, and hand focus to the way on.
  useEffect(() => {
    if (index === null) return;
    walkTo(stops[index].target);
    cardRef.current?.querySelector<HTMLElement>("[data-forward]")?.focus({ preventScroll: true });
  }, [index]);

  // When the card goes, focus that went with it returns to whatever started the tour.
  useEffect(() => {
    if (!touring && document.activeElement === document.body) openerRef.current?.focus({ preventScroll: true });
  }, [touring]);

  useEffect(() => {
    if (!touring) return;
    function onKey(e: KeyboardEvent) {
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (e.altKey || e.ctrlKey || e.metaKey) return; // Alt+← is the browser's Back
      if (target?.closest("input, textarea, select, [contenteditable]")) return; // typing, e.g. the note at the Desk
      if ((e.key === " " || e.key === "Enter") && target && cardRef.current?.contains(target)) return; // pressing a card button
      const step = tourKey(e.key);
      if (step === null) return;
      if (step === "end") return setIndex(null); // the key then scrolls the page, as the visitor meant
      e.preventDefault();
      setIndex((i) => (i === null ? null : nextStop(i, step, stops.length)));
    }
    // Scrolling away ends the tour where the visitor is.
    function onAway(e: Event) {
      if (!cardRef.current?.contains(e.target as Node)) setIndex(null);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onAway, { passive: true });
    window.addEventListener("touchmove", onAway, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onAway);
      window.removeEventListener("touchmove", onAway);
    };
  }, [touring]);

  if (index === null) return null;
  const stop = stops[index];
  const { num, name } = room(stop.room);
  const last = index === stops.length - 1;

  function leaveNote() {
    const note = document.querySelector<HTMLTextAreaElement>("#contact textarea");
    note?.focus();
    setIndex(null);
  }

  return (
    <div
      ref={cardRef}
      role="region"
      aria-label="Guided tour"
      // brutal-shadow is a plain class (no sm: variant); on a phone's bottom sheet its offset falls off-screen
      className="brutal-shadow fixed inset-x-0 bottom-0 z-[85] border-t-4 border-ink bg-plaster p-5 text-ink sm:inset-x-auto sm:bottom-6 sm:left-1/2 sm:w-[calc(100%-3rem)] sm:max-w-md sm:-translate-x-1/2 sm:border-4"
    >
      <div aria-live="polite">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60">
          Stop {index + 1} of {stops.length} · Room {num} · {name}
        </p>
        <h2 className="mt-2 font-display text-2xl uppercase leading-tight tracking-tight">{stop.title}</h2>
        <p className="mt-2 text-sm leading-relaxed">{stop.caption}</p>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.15em]">
        <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)} className={action}>
          ← Back
        </button>
        {last ? (
          <>
            <a data-forward href="/catalogue" className={`${action} bg-ink text-plaster`}>
              Take the catalogue
            </a>
            <button type="button" onClick={leaveNote} className={action}>
              Leave a note
            </button>
          </>
        ) : (
          <button data-forward type="button" onClick={() => setIndex(index + 1)} className={`${action} bg-ink text-plaster`}>
            Next stop →
          </button>
        )}
        <button type="button" onClick={() => setIndex(null)} className="ml-auto px-1 py-1.5 uppercase hover:underline">
          End tour ×
        </button>
      </div>
    </div>
  );
}
