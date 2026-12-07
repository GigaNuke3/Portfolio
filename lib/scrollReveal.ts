import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function revealOnScroll(targets: string, scope: Element) {
  gsap.utils.toArray<HTMLElement>(targets, scope).forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
      },
    });
  });
}

// Each room's top hairline draws itself like a doorway as the visitor crosses into it.
export function drawThresholds(scope: Element) {
  gsap.utils.toArray<HTMLElement>("[data-threshold]", scope).forEach((el) => {
    gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.4,
        ease: "power3.inOut",
        scrollTrigger: { trigger: el, start: "top 85%" },
      },
    );
  });
}

// Room titles are set like type: each line is a mask its letters rise into as the visitor arrives.
// autoSplit re-sets the lines after fonts load or the width changes, and returns the tween so it survives.
export function typesetHeadings(scope: Element) {
  gsap.utils.toArray<HTMLElement>("[data-room] h2", scope).forEach((el) => {
    SplitText.create(el, {
      type: "lines,chars",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.chars, {
          yPercent: 100,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.02,
          scrollTrigger: { trigger: el, start: "top 85%" },
        }),
    });
  });
}
