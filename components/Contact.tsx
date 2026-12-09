"use client";

import { useEffect, useRef, useState } from "react";
import RoomLabel from "@/components/RoomLabel";
import { roomAttrs } from "@/data/rooms";
import { artist } from "@/data/artist";
import { startNote } from "@/lib/commission";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const noteRef = useRef<HTMLTextAreaElement>(null);

  // "Commission this" (Room VI) is a plain link here; with JS it also starts the note, keeping
  // anything the visitor already wrote. It never sends anything.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest<HTMLElement>("[data-commission]");
      const note = noteRef.current;
      if (!link || !note) return;
      const next = startNote(note.value, link.dataset.commission ?? "");
      if (next !== null) note.value = next;
      note.focus({ preventScroll: true }); // the walk to the Desk does the scrolling
      note.setSelectionRange(note.value.length, note.value.length);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setStatus("sent");
      form.reset();
    } else {
      setStatus("error");
    }
  }

  return (
    <section
      {...roomAttrs("contact")}
      data-sketch="<Contact />"
      className="relative px-6 py-24 text-center sm:px-12 sm:py-32"
    >
      <div className="mx-auto max-w-6xl text-left">
        <RoomLabel id="contact" />
      </div>
      <h2 className="reveal font-display text-4xl uppercase tracking-tight sm:text-6xl">
        Leave a note at the desk.
      </h2>
      <p className="reveal mt-3 text-base leading-relaxed">Contact me: leave a note, or take the catalogue.</p>

      <ul className="reveal mt-12 flex flex-wrap justify-center gap-4 font-mono text-sm uppercase tracking-wide">
        <li>
          <a
            href={artist.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-ink px-4 py-2 hover:bg-ink hover:text-plaster"
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            href={artist.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-ink px-4 py-2 hover:bg-ink hover:text-plaster"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href={`mailto:${artist.email}`}
            className="border-2 border-ink px-4 py-2 hover:bg-ink hover:text-plaster"
          >
            Email
          </a>
        </li>
      </ul>

      {/* The Desk's two exits: a note to the artist, or the catalogue to take away. */}
      <div className="mx-auto mt-14 grid max-w-5xl gap-12 text-left md:grid-cols-2">
        <div className="reveal">
          <h3 className="font-display text-2xl uppercase tracking-tight sm:text-3xl">Leave a note</h3>
          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-4"
          >
            <input
              name="name"
              required
              placeholder="Your name"
              className="border-4 border-ink bg-plaster px-4 py-3 font-mono placeholder:text-ink/60 focus:outline-none focus:ring-4 focus:ring-ink"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Your email"
              className="border-4 border-ink bg-plaster px-4 py-3 font-mono placeholder:text-ink/60 focus:outline-none focus:ring-4 focus:ring-ink"
            />
            <textarea
              ref={noteRef}
              name="message"
              required
              rows={5}
              placeholder="Your note to the curator"
              className="border-4 border-ink bg-plaster px-4 py-3 font-mono placeholder:text-ink/60 focus:outline-none focus:ring-4 focus:ring-ink"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="brutal-shadow border-4 border-ink bg-ink px-6 py-3 font-mono uppercase tracking-wide text-plaster hover:bg-plaster hover:text-ink disabled:opacity-60"
            >
              {status === "sending" ? "Leaving note…" : "Leave note"}
            </button>
            {status === "sent" && (
              <p className="font-mono text-sm text-ink">
                Note received — thank you, I&apos;ll get back to you.
              </p>
            )}
            {status === "error" && (
              <p className="font-mono text-sm text-ink">
                Something went wrong — try again in a moment.
              </p>
            )}
          </form>
        </div>

        <div className="reveal md:border-l-2 md:border-ink md:pl-12">
          <h3 className="font-display text-2xl uppercase tracking-tight sm:text-3xl">Take the catalogue</h3>
          <p className="mt-6 max-w-[40ch] text-base leading-relaxed">
            Every record, work and specimen in one booklet. Print it for a plain résumé.
          </p>
          <a
            href="/catalogue"
            data-cursor="Read"
            className="brutal-shadow mt-8 inline-block border-4 border-ink bg-plaster px-6 py-3 font-mono uppercase tracking-wide text-ink hover:bg-ink hover:text-plaster"
          >
            Open the catalogue →
          </a>
        </div>
      </div>
    </section>
  );
}
