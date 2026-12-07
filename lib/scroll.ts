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
  if (lenis) lenis.scrollTo(el);
  else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  return true;
}
