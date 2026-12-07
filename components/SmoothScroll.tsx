"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToTarget, setLenis } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

// Inertial wheel scrolling, run on GSAP's clock so every ScrollTrigger scrub reads the frame Lenis wrote.
// Touch keeps native scrolling (Lenis default); reduced motion keeps the browser's scrolling entirely.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: false });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page links glide instead of jumping. Lenis's own `anchors` option lets the native jump
    // through first (no preventDefault), which flashes the target before gliding.
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // getAttribute, not .hash: SVG <a> elements have no .hash
      const link = (e.target as Element | null)?.closest('a[href^="#"]');
      const hash = link?.getAttribute("href") ?? "";
      if (!link || hash.length < 2 || link.getAttribute("target") === "_blank") return;
      if (!scrollToTarget(hash)) return;
      e.preventDefault();
      history.pushState(null, "", hash);
    }
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
