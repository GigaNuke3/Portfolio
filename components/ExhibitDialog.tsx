"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Exhibit } from "@/data/exhibits";
import WallLabel from "@/components/WallLabel";

export default function ExhibitDialog({ exhibit, onClose }: { exhibit: Exhibit | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (exhibit && !dialog.open) dialog.showModal();
    if (!exhibit && dialog.open) dialog.close();
  }, [exhibit]);

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      className="pointer-events-auto m-auto w-[min(90vw,32rem)] border-4 border-ink bg-plaster p-0 text-ink backdrop:bg-black/70"
    >
      {exhibit && (
        <article className="p-8">
          {/* the plaque below names and explains it */}
          <Image
            src={exhibit.image}
            alt=""
            sizes="(min-width: 640px) 28rem, 90vw"
            placeholder="blur"
            className="brutal-shadow-sm mx-auto mb-6 h-auto max-h-[40vh] w-auto max-w-full border-2 border-ink"
          />
          <WallLabel number={`Exhibit ${exhibit.no}`} title={exhibit.title} object={exhibit.after} medium={exhibit.medium} />
          <p className="mt-5 border-l-4 border-ink pl-4 text-lg leading-snug">{exhibit.meaning}</p>
          <p className="mt-5 text-sm leading-relaxed">{exhibit.plaque}</p>
          <div className="mt-6 flex items-center justify-between gap-4">
            <a
              href={exhibit.target}
              onClick={() => ref.current?.close()}
              className="border-2 border-ink px-4 py-1.5 font-mono text-xs uppercase tracking-wide hover:bg-ink hover:text-plaster"
            >
              {exhibit.targetLabel} →
            </a>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="font-mono text-xs uppercase tracking-[0.2em] hover:underline"
            >
              Close ×
            </button>
          </div>
        </article>
      )}
    </dialog>
  );
}
