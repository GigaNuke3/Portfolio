import { useEffect, useState } from "react";
import { rooms } from "@/data/rooms";

// Which room the visitor is standing in: the one crossing the viewport's middle line, as an index into
// the register; -1 until the first observation. The floor plan, menu bar and map all read it.
export function useCurrentRoom(): number {
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(rooms.findIndex((r) => r.id === entry.target.id));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-room]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return current;
}
