import { test } from "node:test";
import assert from "node:assert/strict";
import { SPRITE, spriteRects } from "./sprite.ts";

test("every row of the sprite grid is 11 cells wide", () => {
  for (const row of SPRITE) assert.equal(row.length, 11, row);
});

test("one rect per painted cell", () => {
  const painted = SPRITE.join("").replace(/\./g, "").length;
  assert.equal(spriteRects(SPRITE).length, painted);
});

test("the sprite has exactly two eyes", () => {
  assert.equal(spriteRects(SPRITE).filter((r) => r.eye).length, 2);
});

test("rects carry grid coordinates and mark eyes", () => {
  assert.deepEqual(spriteRects(["X.", ".E"]), [
    { x: 0, y: 0, eye: false },
    { x: 1, y: 1, eye: true },
  ]);
});

// Pixels that only touch diagonally read as loose dots at favicon size.
function isConnected(grid: readonly string[]) {
  const cells = spriteRects(grid).map(({ x, y }) => `${x},${y}`);
  const painted = new Set(cells);
  const seen = new Set([cells[0]]);
  const queue = [cells[0]];
  while (queue.length) {
    const [x, y] = queue.pop()!.split(",").map(Number);
    for (const next of [`${x + 1},${y}`, `${x - 1},${y}`, `${x},${y + 1}`, `${x},${y - 1}`]) {
      if (painted.has(next) && !seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return seen.size === painted.size;
}

test("diagonal-only neighbours count as disconnected", () => {
  assert.equal(isConnected(["X.", ".X"]), false);
});

test("every pixel of the sprite joins the body", () => {
  assert.equal(isConnected(SPRITE), true);
});
