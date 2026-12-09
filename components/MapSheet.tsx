"use client";

import PlanDrawing from "@/components/PlanDrawing";
import TourButton from "@/components/TourButton";
import { rooms } from "@/data/rooms";
import { useCurrentRoom } from "@/lib/useCurrentRoom";

// Narrower than the menu bar, the rooms live on a map. Native popover: the button opens it without JS,
// Esc and Close shut it; with JS, picking a room also folds the map away.
export default function MapSheet() {
  const current = useCurrentRoom();
  return (
    <>
      <button
        type="button"
        popoverTarget="museum-map"
        data-cursor="Map"
        className="whitespace-nowrap border-2 border-ink px-2 py-0.5 text-ink hover:bg-ink hover:text-plaster xl:hidden"
      >
        Map
      </button>
      <div
        id="museum-map"
        popover="auto"
        role="dialog"
        aria-label="Museum map"
        data-lenis-prevent
        onClick={(e) => {
          if ((e.target as Element).closest("a")) e.currentTarget.hidePopover();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-plaster p-6 text-left normal-case tracking-normal text-ink sm:p-12"
      >
        <div className="mx-auto max-w-xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60">The Eco Collection</p>
              <h2 className="mt-2 font-display text-3xl uppercase">Floor plan</h2>
            </div>
            <button
              type="button"
              popoverTarget="museum-map"
              popoverTargetAction="hide"
              className="font-mono text-xs uppercase tracking-[0.2em] hover:underline"
            >
              Close ×
            </button>
          </div>

          <TourButton className="mt-6 border-2 border-ink px-3 py-1.5 font-mono text-xs uppercase tracking-[0.2em] hover:bg-ink hover:text-plaster">
            Take the guided tour
          </TourButton>

          <div className="mt-8">
            <PlanDrawing current={current} cell={44} />
          </div>

          <ol className="mt-8 border-t-2 border-ink">
            {rooms.map((room, i) => (
              <li key={room.id} className="border-b border-ink/30">
                <a
                  href={`#${room.id}`}
                  aria-current={i === current ? "location" : undefined}
                  className="group flex items-baseline gap-4 py-3"
                >
                  <span className="w-10 shrink-0 font-mono text-xs">{room.num}</span>
                  <span>
                    <span className="block font-display text-lg uppercase leading-tight group-hover:underline group-aria-[current]:underline">
                      {room.name}
                    </span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">{room.plain}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
