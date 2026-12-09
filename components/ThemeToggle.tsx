"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    // the pre-hydration script may have restored this visit's dark choice — read post-mount to stay SSR-safe
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (document.documentElement.dataset.theme === "dark") setTheme("dark");
  }, []);

  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    sessionStorage.setItem("theme", next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="whitespace-nowrap border-2 border-ink px-2 py-0.5 text-ink hover:bg-ink hover:text-plaster"
    >
      {theme === "light" ? "Lights off" : "Lights on"}
    </button>
  );
}
