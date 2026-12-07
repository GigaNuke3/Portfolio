"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

// Turns an image slightly toward the cursor, like an object examined under museum glass,
// with the glass catching the light where the pointer is. Callers give it a positioned box.
export default function Tilt({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const glare = glareRef.current;
    if (!el || !glare) return;
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    gsap.set(el, { transformPerspective: 900 });
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });

    function move(e: PointerEvent) {
      const r = el!.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      ry((x - 0.5) * 4);
      rx(-(y - 0.5) * 4);
      glare!.style.setProperty("--gx", `${x * 100}%`);
      glare!.style.setProperty("--gy", `${y * 100}%`);
      glare!.style.opacity = "1";
    }
    function leave() {
      rx(0);
      ry(0);
      glare!.style.opacity = "0";
    }

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
      <span
        ref={glareRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        // light on glass is white in either theme
        style={{ background: "radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgb(255 255 255 / 0.28), transparent 55%)" }}
      />
    </div>
  );
}
