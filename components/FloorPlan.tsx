"use client";

import { useEffect, useState } from "react";
import Sprite from "@/components/Sprite";
import { PLAN_COLS, roomCell } from "@/lib/floorplan";

type Room = { num: string; name: string; id: string };

const CELL = 22; // px per room on the plan
const DOOR = 8; // px doorway between consecutive rooms
const SPRITE_W = 14;
const SPRITE_H = (SPRITE_W * 8) / 11;

// Wayfinding: the exhibition's floor plan, with the fresco's sprite standing in the current room.
// Rooms come from the page's own [data-room] sections, so the plan can't drift from the tour.
export default function FloorPlan() {
  const [plan, setPlan] = useState<{ rooms: Room[]; current: number } | null>(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("[data-room]")];
    const rooms = sections.map((el) => ({ num: el.dataset.room ?? "", name: el.dataset.roomName ?? "", id: el.id }));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setPlan({ rooms, current: sections.indexOf(entry.target as HTMLElement) });
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (!plan || plan.current < 1) return null; // the Entrance is its own spectacle
  const { rooms, current } = plan;
  const here = rooms[current];
  const at = roomCell(current);
  const cells = rooms.map((_, i) => roomCell(i));
  const width = PLAN_COLS * CELL + 1;
  const height = (Math.max(...cells.map((c) => c.row)) + 1) * CELL + 1;

  // A doorway is a gap punched (in plaster colour) through the wall two consecutive rooms share.
  const doors = cells.slice(1).map((b, i) => {
    const a = cells[i];
    if (a.row === b.row) {
      const x = Math.max(a.col, b.col) * CELL + 0.5;
      const y = a.row * CELL + CELL / 2;
      return { x1: x, y1: y - DOOR / 2, x2: x, y2: y + DOOR / 2 };
    }
    const x = a.col * CELL + CELL / 2;
    const y = Math.max(a.row, b.row) * CELL + 0.5;
    return { x1: x - DOOR / 2, y1: y, x2: x + DOOR / 2, y2: y };
  });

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

      <div className="relative mt-2 hidden lg:block" style={{ width, height }}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden className="block">
          {cells.map(({ col, row }, i) => (
            <g key={rooms[i].id}>
              <rect
                x={col * CELL + 0.5}
                y={row * CELL + 0.5}
                width={CELL}
                height={CELL}
                fill={i === current ? "var(--ink)" : "none"}
                stroke="var(--ink)"
              />
              {i !== current && (
                <text
                  x={col * CELL + CELL / 2 + 0.5}
                  y={row * CELL + CELL / 2 + 3}
                  textAnchor="middle"
                  fill="var(--ink)"
                  className="font-mono text-[7px]"
                >
                  {rooms[i].num}
                </text>
              )}
            </g>
          ))}
          {/* the entrance door, then a doorway between each room and the next */}
          {[{ x1: 0.5, y1: CELL / 2 - DOOR / 2, x2: 0.5, y2: CELL / 2 + DOOR / 2 }, ...doors].map((d, i) => (
            <line key={i} {...d} stroke="var(--plaster)" strokeWidth={2} />
          ))}
        </svg>

        {/* Mouse shortcuts over the drawing; the list above is the accessible way in. */}
        {cells.map(({ col, row }, i) => (
          <a
            key={rooms[i].id}
            href={`#${rooms[i].id}`}
            tabIndex={-1}
            aria-hidden
            data-cursor="Walk"
            title={`Room ${rooms[i].num} · ${rooms[i].name}`}
            className="absolute"
            style={{ left: col * CELL, top: row * CELL, width: CELL + 1, height: CELL + 1 }}
          />
        ))}

        <div
          className="pointer-events-none absolute left-0 top-0 transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
          style={{
            width: SPRITE_W,
            transform: `translate(${at.col * CELL + (CELL + 1 - SPRITE_W) / 2}px, ${at.row * CELL + (CELL + 1 - SPRITE_H) / 2}px)`,
          }}
        >
          {/* faces the way the tour walks: right along the top row, left along the bottom */}
          <Sprite className={`sprite-bob block w-full ${at.row === 0 ? "-scale-x-100" : ""}`} />
        </div>
      </div>
    </nav>
  );
}
