"use client";

import { useEffect, useState } from "react";
import { glideTo, glideToId } from "@/lib/smoothScroll";

type Section = { id: string; label: string };

/**
 * Desktop: a floating rail on the right showing every section, the one being
 * read, how far down the page you are, and a back-to-top button.
 * Phones/tablets: a thin progress bar at the top and a back-to-top button.
 */
export default function ScrollProgress({ sections, backToTopLabel }: { sections: readonly Section[]; backToTopLabel: string }) {
  const [progress, setProgress] = useState(0); // 0–1 over the whole page
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      // The section being read: the last one whose top has passed 35% of the
      // viewport. At the very bottom, the last section wins.
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      if (max > 0 && y >= max - 2) current = sections[sections.length - 1]?.id ?? current;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections]);

  const activeIndex = sections.findIndex((s) => s.id === active);
  const showTop = progress > 0.04;
  const pct = Math.round(progress * 100);

  const toTop = () => {
    glideTo(0);
    document.getElementById("top")?.focus({ preventScroll: true });
  };

  return (
    <>
      {/* ---------- Desktop rail ---------- */}
      <nav
        aria-label="Reading progress"
        className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end lg:flex min-[1500px]:right-6"
      >
        <div className="relative py-1">
          {/* Track behind the dots, filled to the current scroll position */}
          <span aria-hidden="true" className="absolute bottom-3 right-[5px] top-3 w-0.5 rounded-full bg-line" />
          <span
            aria-hidden="true"
            className="absolute right-[5px] top-3 w-0.5 rounded-full bg-accent transition-[height] duration-150"
            style={{ height: `calc((100% - 1.5rem) * ${progress})` }}
          />
        <ol className="relative flex flex-col items-end gap-4">
          {sections.map((s, i) => {
            const isActive = s.id === active;
            const passed = activeIndex >= 0 && i < activeIndex;
            return (
              <li key={s.id} className="relative">
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    // Let modified clicks (new tab etc.) behave normally.
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    e.preventDefault();
                    glideToId(s.id);
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className="group flex items-center gap-2.5 rounded-full outline-offset-4"
                >
                  <span
                    className={`whitespace-nowrap rounded-full border-[1.5px] border-line bg-surface px-2.5 py-1 text-xs font-medium shadow-soft transition-opacity duration-150 ${
                      isActive ? "text-accent opacity-0 min-[1400px]:opacity-100" : "text-muted opacity-0"
                    } group-hover:opacity-100 group-focus-visible:opacity-100 min-[1500px]:opacity-100 min-[1500px]:border-transparent min-[1500px]:bg-transparent min-[1500px]:shadow-none`}
                  >
                    {s.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`block size-3 rounded-full border-2 transition-all duration-150 ${
                      isActive
                        ? "scale-125 border-accent bg-accent ring-4 ring-sky-soft"
                        : passed
                          ? "border-accent bg-sky"
                          : "border-line bg-surface group-hover:border-sky"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ol>
        </div>

        <p className="mt-4 font-mono text-[11px] text-muted" aria-hidden="true">
          {pct}%
        </p>
        <button
          type="button"
          onClick={toTop}
          aria-label={backToTopLabel}
          tabIndex={showTop ? 0 : -1}
          className={`mt-2 grid size-9 place-items-center rounded-full border-[1.5px] border-line bg-surface text-accent shadow-soft transition-all duration-200 hover:border-accent ${
            showTop ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
          }`}
        >
          <span aria-hidden="true">↑</span>
        </button>
      </nav>

      {/* ---------- Phones / tablets ---------- */}
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-30 h-1 lg:hidden">
        <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <button
        type="button"
        onClick={toTop}
        aria-label={backToTopLabel}
        tabIndex={showTop ? 0 : -1}
        className={`fixed bottom-4 right-4 z-30 grid size-11 place-items-center rounded-full bg-accent text-on-accent shadow-soft transition-all duration-200 lg:hidden ${
          showTop ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <span aria-hidden="true">↑</span>
      </button>
    </>
  );
}
