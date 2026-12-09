import { test } from "node:test";
import assert from "node:assert/strict";
import { rooms, roomAttrs } from "../data/rooms.ts";

test("seven rooms, numbered I–VII in tour order", () => {
  assert.deepEqual(rooms.map((r) => r.num), ["I", "II", "III", "IV", "V", "VI", "VII"]);
  assert.deepEqual(rooms.map((r) => r.id), ["home", "about", "projects", "experience", "skills", "services", "contact"]);
});

test("museum names, menu names and plain words", () => {
  assert.deepEqual(rooms.map((r) => r.name), ["Entrance", "The Artist", "The Works", "The Archive", "The Collection", "Commissions", "The Desk"]);
  assert.deepEqual(rooms.map((r) => r.short), ["Entrance", "Artist", "Works", "Archive", "Collection", "Commissions", "Desk"]);
  assert.deepEqual(rooms.map((r) => r.plain), ["Home", "About", "Projects", "Experience & education", "Skills", "Services", "Contact"]);
});

test("roomAttrs gives a section its id and room attributes", () => {
  assert.deepEqual(roomAttrs("experience"), { id: "experience", "data-room": "IV", "data-room-name": "The Archive" });
});
