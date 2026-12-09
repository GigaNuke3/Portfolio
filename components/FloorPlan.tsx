"use client";

import PlanDrawing from "@/components/PlanDrawing";
import { rooms } from "@/data/rooms";
import { useCurrentRoom } from "@/lib/useCurrentRoom";

// Wayfinding: the exhibition's floor plan, with the fresco's sprite standing in the current room.
export default function FloorPlan() {
  const current = useCurrentRoom();
  if (current < 1) return null; // the Entrance is its own spectacle
  const here = rooms[current];

  return (
    <nav aria-label="Floor plan" className="group fixed bottom-4 left-4 z-40 hidden border border-ink bg-plaster p-3 sm:block">
      <div className="overflow-hidden">
        <p key={here.num} className="animate-plaque-in font-mono text-[10px] uppercase tracking-[0.3em] text-ink">
          Room {here.num} · {here.name}
        </p>
      </div>

      {/* Visually hidden until hover/focus, but always focusable — so keyboard visitors can open it too. */}
      <ol className="sr-only group-focus-within:not-sr-only group-focus-within:mt-2 group-focus-within:border-t group-focus-within:border-ink/30 group-focus-within:pt-2 group-hover:not-sr-only group-hover:mt-2 group-hover:border-t group-hover:border-ink/30 group-hover:pt-2">
        {rooms.map((room, i) => (
          <li key={room.id}>
            <a
              href={`#${room.id}`}
              aria-current={i === current ? "location" : undefined}
              className="block py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink hover:underline aria-[current]:font-bold"
            >
              {room.num} · {room.name}
            </a>
          </li>
        ))}
      </ol>

      <div className="mt-2 hidden lg:block">
        <PlanDrawing current={current} cell={22} />
      </div>
    </nav>
  );
}
