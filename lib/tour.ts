// The guided tour's rules, apart from its card so they can be tested. No imports.

/** Where "next" or "back" leads from stop `index` of `total`; null when the tour is over. */
export function nextStop(index: number, action: "next" | "back", total: number): number | null {
  if (action === "back") return Math.max(0, index - 1);
  return index + 1 < total ? index + 1 : null;
}

const ENDS = ["Escape", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "];

/** What a key does during the tour: arrows step; Esc, and every key that scrolls the page, end it. */
export function tourKey(key: string): "next" | "back" | "end" | null {
  if (key === "ArrowRight") return "next";
  if (key === "ArrowLeft") return "back";
  return ENDS.includes(key) ? "end" : null;
}
