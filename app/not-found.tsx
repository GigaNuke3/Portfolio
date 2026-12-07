import Link from "next/link";
import Sprite from "@/components/Sprite";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <Sprite className="sprite-bob w-28 sm:w-36" />
      <p className="mt-10 font-mono text-xs uppercase tracking-[0.35em] text-ink/60">Room 404 · Closed</p>
      <h1 className="mt-4 max-w-[18ch] font-display text-4xl uppercase leading-tight sm:text-6xl">
        This room is closed for restoration.
      </h1>
      <p className="mt-5 max-w-[46ch] text-sm leading-relaxed">
        The work you came for has been moved, or was never hung. Even the sprite wandered off the fresco
        looking for it.
      </p>
      <Link
        href="/"
        className="brutal-shadow mt-10 border-4 border-ink bg-ink px-6 py-3 font-mono text-sm uppercase tracking-wide text-plaster hover:bg-plaster hover:text-ink"
      >
        ← Return to the Entrance
      </Link>
    </main>
  );
}
