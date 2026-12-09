// The room register: the menu, room labels, floor plan, map and tour all read it. No imports, so lib tests can load it.
export type RoomId = "home" | "about" | "projects" | "experience" | "skills" | "services" | "contact";

/** num + name are the museum's signage, short fits the menu bar, plain says what the room holds. */
export type Room = { num: string; name: string; short: string; plain: string; id: RoomId };

export const rooms: Room[] = [
  { num: "I", name: "Entrance", short: "Entrance", plain: "Home", id: "home" },
  { num: "II", name: "The Artist", short: "Artist", plain: "About", id: "about" },
  { num: "III", name: "The Works", short: "Works", plain: "Projects", id: "projects" },
  { num: "IV", name: "The Archive", short: "Archive", plain: "Experience & education", id: "experience" },
  { num: "V", name: "The Collection", short: "Collection", plain: "Skills", id: "skills" },
  { num: "VI", name: "Commissions", short: "Commissions", plain: "Services", id: "services" },
  { num: "VII", name: "The Desk", short: "Desk", plain: "Contact", id: "contact" },
];

export const room = (id: RoomId) => rooms.find((r) => r.id === id)!;

/** Spread onto a room's <section>: its anchor plus the attributes the floor plan and tour read. */
export function roomAttrs(id: RoomId) {
  const { num, name } = room(id);
  return { id, "data-room": num, "data-room-name": name };
}
