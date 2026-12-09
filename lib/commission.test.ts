import { test } from "node:test";
import assert from "node:assert/strict";
import { startNote } from "./commission.ts";

const starter = (t: string) => `I'd like to commission: ${t}.\n\n`;

test("an empty note gets the starter", () => {
  assert.equal(startNote("", "Report Automation"), starter("Report Automation"));
  assert.equal(startNote("  \n", "Report Automation"), starter("Report Automation"));
});

test("an untouched starter is swapped for the new one", () => {
  assert.equal(startNote(starter("Document Q&A Assistants"), "Web Development"), starter("Web Development"));
});

test("anything the visitor wrote is kept", () => {
  assert.equal(startNote(starter("Web Development") + "We need a portal.", "Report Automation"), null);
  assert.equal(startNote("Hello there", "Report Automation"), null);
});
