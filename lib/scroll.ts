import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

// Walks to a room or artifact: Lenis glides there when it's running, otherwise the browser scrolls.
// Both honour the target's scroll-margin-top, so headings clear the fixed header the same way.
export function scrollToTarget(target: string | HTMLElement): boolean {
  const el = typeof target === "string" ? document.getElementById(target.replace(/^#/, "")) : target;
  if (!el) return false;
  if (lenis) {
    // Lenis would measure against its own scroll position, which lags right after the browser re-anchors
    // the page (a frame above the view unfolding), so measure against the live one and hand it a number.
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    lenis.scrollTo(el.getBoundingClientRect().top + window.scrollY - margin - pendingReveal(el));
  } else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  return true;
}

// Walks to a record the way the console and the tour do: opens its folded record (<details>), unfolds
// a minimized frame around it, then walks there. False if the target isn't on the page.
export function walkTo(hash: string): boolean {
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return false;
  const record = el.querySelector("details");
  if (record) record.open = true;
  // a minimized frame unfolds before the walk
  el.closest("[data-minimized]")?.querySelector<HTMLButtonElement>("[data-minimize]")?.click();
  return scrollToTarget(el);
}

// How far unplayed reveals (lib/scrollReveal: rise 40px into place) hold a target below where it will rest.
// Only reveals count: the Entrance's pin also translates, and there the translated spot is the right one.
function pendingReveal(el: HTMLElement) {
  let offset = 0;
  for (let node = el.closest<HTMLElement>(".reveal"); node; node = node.parentElement?.closest<HTMLElement>(".reveal") ?? null) {
    offset += new DOMMatrixReadOnly(getComputedStyle(node).transform).m42;
  }
  return offset;
}
