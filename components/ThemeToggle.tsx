"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const EVENT = "themechange";

/** The theme in effect: the visitor's saved choice, else the system setting. */
function current(): Theme {
  const set = document.documentElement.dataset.theme;
  if (set === "light" || set === "dark") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/**
 * Light/dark switch. The choice is saved in localStorage ("theme") and applied
 * before first paint by the script in app/layout.tsx. Several toggles on the
 * page stay in sync through a "themechange" event.
 */
export default function ThemeToggle({ className = "", tabIndex }: { className?: string; tabIndex?: number }) {
  const [theme, setTheme] = useState<Theme | null>(null); // null until mounted

  useEffect(() => {
    const sync = () => setTheme(current());
    sync();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", sync);
    window.addEventListener(EVENT, sync);
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener(EVENT, sync);
    };
  }, []);

  const toggle = () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  };

  const dark = theme === "dark";
  const label = dark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      tabIndex={tabIndex}
      aria-label={label}
      title={label}
      className={`grid size-9 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent ${className}`}
    >
      {theme === null ? (
        <span className="size-[18px]" aria-hidden="true" />
      ) : dark ? (
        // sun: shown in dark mode, switches to light
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        // moon: shown in light mode, switches to dark
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z" />
        </svg>
      )}
    </button>
  );
}
