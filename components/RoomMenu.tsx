"use client";

import { rooms } from "@/data/rooms";
import { useCurrentRoom } from "@/lib/useCurrentRoom";

// The menu bar names the rooms, numeral first; the room the visitor stands in is marked, as on the floor plan.
export default function RoomMenu() {
  const current = useCurrentRoom();
  return (
    <nav aria-label="Rooms" className="hidden items-center gap-1 xl:flex">
      {rooms.map((room, i) => (
        <a
          key={room.id}
          href={`#${room.id}`}
          aria-current={i === current ? "location" : undefined}
          className="whitespace-nowrap px-1.5 py-0.5 text-ink hover:bg-ink hover:text-plaster aria-[current]:bg-ink aria-[current]:text-plaster"
        >
          <span className="opacity-60">{room.num}</span> {room.short}
        </a>
      ))}
    </nav>
  );
}
