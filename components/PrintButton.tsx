"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Prints the page (the catalogue's plain edition). Rendered only once JS runs, so a visitor without it
// never meets a dead button; the browser's own Print still works for them.
export default function PrintButton({ className = "" }: { className?: string }) {
  const scripted = useSyncExternalStore(subscribe, () => true, () => false);
  if (!scripted) return null;
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      Save as PDF
    </button>
  );
}
