import { test } from "node:test";
import assert from "node:assert/strict";
import { nextStop, tourKey } from "./tour.ts";
import { stops } from "../data/tour.ts";

test("next walks forward and ends after the last stop", () => {
  assert.equal(nextStop(0, "next", 8), 1);
  assert.equal(nextStop(7, "next", 8), null);
});

test("back stops at the first stop", () => {
  assert.equal(nextStop(3, "back", 8), 2);
  assert.equal(nextStop(0, "back", 8), 0);
});

test("arrows step; Esc and scroll keys end; other keys do nothing", () => {
  assert.equal(tourKey("ArrowRight"), "next");
  assert.equal(tourKey("ArrowLeft"), "back");
  for (const k of ["Escape", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]) assert.equal(tourKey(k), "end", k);
  assert.equal(tourKey("Enter"), null);
  assert.equal(tourKey("a"), null);
});

test("eight stops from The Artist to The Desk", () => {
  assert.equal(stops.length, 8);
  assert.equal(stops[0].target, "#about");
  assert.equal(stops.at(-1)?.target, "#contact");
});

test("every caption is at most two sentences and 35 words", () => {
  for (const { title, caption } of stops) {
    assert.ok(caption.split(/\s+/).length <= 35, `${title}: ${caption.split(/\s+/).length} words`);
    assert.ok((caption.match(/[.!?](\s|$)/g) ?? []).length <= 2, `${title}: more than two sentences`);
  }
});
