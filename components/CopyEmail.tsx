"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Copies the email address and confirms it: the label changes to "Copied!",
 * screen readers hear it (aria-live), and a few tiny clouds and sparkles pop
 * out for 600ms (skipped with reduced motion by the global rule).
 */
export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const [burst, setBurst] = useState(0); // remounts the burst so it replays
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
      setBurst((b) => b + 1);
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2200);
  };

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-line bg-surface px-4 py-2.5 text-sm font-semibold transition-colors hover:border-accent"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {state === "copied" ? (
            <path d="m5 12 5 5 9-10" />
          ) : (
            <>
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V6a2 2 0 0 1 2-2h9" />
            </>
          )}
        </svg>
        {state === "copied" ? "Copied!" : state === "failed" ? "Copy failed" : "Copy email"}
      </button>

      {/* Announced once per copy; visually the button label already says it */}
      <span className="sr-only" aria-live="polite">
        {state === "copied" ? "Email address copied to clipboard" : state === "failed" ? "Couldn't copy. The address is " + email : ""}
      </span>

      {burst > 0 && (
        <span key={burst} aria-hidden="true" className="pointer-events-none absolute inset-0">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className={`copy-burst copy-burst-${i}`} />
          ))}
        </span>
      )}
    </span>
  );
}
