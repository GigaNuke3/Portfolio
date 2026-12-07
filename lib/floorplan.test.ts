import { test } from "node:test";
import assert from "node:assert/strict";
import { roomCell } from "./floorplan.ts";

test("rooms I–IV run left to right along the top row", () => {
  assert.deepEqual(roomCell(0), { col: 0, row: 0 });
  assert.deepEqual(roomCell(3), { col: 3, row: 0 });
});

test("rooms V–VII come back right to left underneath", () => {
  assert.deepEqual(roomCell(4), { col: 3, row: 1 });
  assert.deepEqual(roomCell(6), { col: 1, row: 1 });
});
