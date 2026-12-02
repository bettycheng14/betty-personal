"use client";

import { useId, useMemo, useState } from "react";
import { search, termsRegex, type Hit, type Source, type Topic } from "@/lib/lookup";

type Props = {
  sources: Source[];
  fallbacks: Source[];
  topics: Topic[];
  label: string;
  placeholder: string;
  quickPicks: readonly string[];
  emptyHint: string;
  emptySuggestions: readonly string[];
};

/** Bolds the matched words inside an evidence line. */
function Mark({ text, terms }: { text: string; terms: string[] }) {
  const re = termsRegex(terms, "gi");
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    // Group 1 is the boundary character before the word; skip past it.
    const i = (m.index ?? 0) + m[1].length;
    if (i > last) out.push(text.slice(last, i));
    out.push(
      <mark key={i} className="rounded bg-sky-soft px-0.5 font-semibold text-ink">
        {m[2]}
      </mark>,
    );
    last = i + m[2].length;
  }
  out.push(text.slice(last));
  return <>{out}</>;
}

function Group({ title, hits, terms, dot }: { title: string; hits: Hit[]; terms: string[]; dot: string }) {
  if (!hits.length) return null;
  return (
    <div>
      <p className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-muted">
        <span className={`size-2 rounded-full ${dot}`} aria-hidden="true" />
        {title}
      </p>
      <ul className="grid gap-1.5">
        {hits.map(({ source, evidence }) => (
          <li key={`${source.kind}-${source.id}`}>
            <a
              href={`#${source.id}`}
              className="block rounded-xl border-[1.5px] border-transparent bg-bg px-3 py-2 transition-colors hover:border-sky"
            >
              <span className="flex flex-wrap items-baseline justify-between gap-x-2 text-[13px] font-semibold">
                {source.heading}
                <span className="font-mono text-[11px] font-normal text-muted">{source.meta}</span>
              </span>
              <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-snug text-muted">
                <Mark text={evidence} terms={terms} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TechLookup(props: Props) {
  const { sources, fallbacks, topics, label, placeholder, quickPicks, emptyHint, emptySuggestions } = props;
  const [query, setQuery] = useState<string>(quickPicks[0] ?? "");
  const inputId = useId();
  const result = useMemo(() => search(query, sources, topics, fallbacks), [query, sources, topics, fallbacks]);

  const total = result ? result.commercial.length + result.deakin.length : 0;
  const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
  /** "2 paid roles", or "in my paid-work stack" when only the stack table matched. */
  const part = (hits: Hit[], one: string, many: string, stackOnly: string) => {
    if (!hits.length) return null;
    const real = hits.filter((h) => h.source.id !== "stack").length;
    return real ? plural(real, one, many) : stackOnly;
  };
  const parts = result
    ? [
        part(result.commercial, "paid role", "paid roles", "in my paid-work stack"),
        part(result.deakin, "academic project", "academic projects", "in my Deakin stack"),
      ].filter(Boolean)
    : [];
  const summary = !result
    ? "Pick a topic or type a technology."
    : total === 0
      ? `${result.label}: no match yet.`
      : `${result.label}: ${parts.join(" · ")}`;

  const pick = (q: string) => setQuery(q);

  return (
    <section aria-labelledby={`${inputId}-label`} className="rounded-tile border-[1.5px] border-line bg-surface p-4 shadow-soft">
      <label id={`${inputId}-label`} htmlFor={inputId} className="text-base font-semibold">
        {label}
      </label>
      <input
        id={inputId}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        className="mt-2 w-full rounded-full border-[1.5px] border-line bg-surface px-4 py-2.5 text-sm outline-none placeholder:text-muted focus-visible:border-accent"
      />
      <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label="Quick picks">
        {quickPicks.map((q) => {
          const on = result?.label.toLowerCase() === q.toLowerCase();
          return (
            <button
              key={q}
              type="button"
              aria-pressed={on}
              onClick={() => pick(q)}
              className={`rounded-full border-[1.5px] px-3 py-1 text-xs font-medium transition-colors ${
                on ? "border-accent bg-accent text-on-accent" : "border-line bg-surface hover:border-sky"
              }`}
            >
              {q}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-3 font-mono text-xs text-accent">
        {summary}
      </p>

      {result && total > 0 && (
        <div className="mt-2.5 grid gap-3">
          <Group title="Commercial" hits={result.commercial} terms={result.terms} dot="bg-accent" />
          <Group title="Deakin" hits={result.deakin} terms={result.terms} dot="bg-sky" />
        </div>
      )}

      {result && total === 0 && (
        <div className="mt-2 text-sm text-muted">
          {emptyHint}{" "}
          {emptySuggestions.map((s, i) => (
            <span key={s}>
              <button type="button" onClick={() => pick(s)} className="font-medium text-accent underline decoration-sky underline-offset-2">
                {s}
              </button>
              {i < emptySuggestions.length - 1 ? ", " : ""}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
