"use client";

import { useScripted } from "@/lib/useScripted";

// Starts the guided tour (components/Tour.tsx) from wherever it sits, closing the sheet or guide it's in.
// The tour needs JS, so without it there is no button at all.
export default function TourButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  if (!useScripted()) return null;
  return (
    <button
      type="button"
      data-cursor="Tour"
      onClick={(e) => {
        const sheet = e.currentTarget.closest<HTMLElement>("[popover]");
        if (sheet?.matches(":popover-open")) sheet.hidePopover();
        window.dispatchEvent(new Event("museum:tour"));
      }}
      className={className}
    >
      {children}
    </button>
  );
}
