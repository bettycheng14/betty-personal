"use client";

import { useId, useRef, useState } from "react";
import TechChip, { TypeIcon } from "./TechChip";
import { typeOfRow } from "@/lib/tech";

type Row = { category: string; commercial: string[]; deakin: string[] };
type View = "all" | "commercial" | "deakin";

const VIEWS: { id: View; label: string }[] = [
  { id: "all", label: "All" },
  { id: "commercial", label: "Commercial" },
  { id: "deakin", label: "Deakin" },
];

/**
 * Tech stack with an All / Commercial / Deakin filter, so a recruiter can see
 * paid-work tech on its own. The server renders "All", so the full table is
 * readable without JavaScript.
 */
export default function TechStack({ rows }: { rows: Row[] }) {
  const [view, setView] = useState<View>("all");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const count = (v: Exclude<View, "all">) => new Set(rows.flatMap((r) => r[v])).size;
  const counts: Record<View, number> = {
    all: new Set(rows.flatMap((r) => [...r.commercial, ...r.deakin])).size,
    commercial: count("commercial"),
    deakin: count("deakin"),
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = VIEWS.length - 1;
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setView(VIEWS[next].id);
    tabs.current[next]?.focus();
  };

  const both = view === "all";
  const cols = both ? "sm:grid-cols-[150px_1fr_1fr]" : "sm:grid-cols-[150px_1fr]";
  const shown = both ? rows : rows.filter((r) => r[view].length);

  return (
    <div>
      <div role="tablist" aria-label="Filter tech stack" className="mb-5 inline-flex rounded-full border-[1.5px] border-line bg-bg p-1">
        {VIEWS.map((v, i) => {
          const selected = v.id === view;
          return (
            <button
              key={v.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${v.id}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setView(v.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                selected ? "bg-accent text-on-accent" : "text-muted hover:text-ink"
              }`}
            >
              {v.label}
              <span className={`ml-1.5 font-mono text-[11px] ${selected ? "opacity-80" : "opacity-70"}`}>{counts[v.id]}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${view}`}>
        {both && (
          <div className={`hidden gap-4 pb-2 font-mono text-xs text-muted sm:grid ${cols}`} aria-hidden="true">
            <span />
            <span>Commercial</span>
            <span>Deakin</span>
          </div>
        )}
        <dl className="grid gap-4">
          {shown.map((row) => {
            const type = typeOfRow(row.category);
            const cell = (which: "commercial" | "deakin") => (
              <dd key={which}>
                {both && <p className="mb-1 font-mono text-[11px] text-muted sm:hidden">{which === "commercial" ? "Commercial" : "Deakin"}</p>}
                <ul className="flex flex-wrap gap-1.5">
                  {row[which].map((s) => (
                    <TechChip key={s} name={s} icon={false} />
                  ))}
                </ul>
              </dd>
            );
            return (
              <div key={row.category} className={`grid gap-2 sm:gap-4 ${cols}`}>
                <dt className="flex items-center gap-2 text-sm font-semibold sm:items-start sm:pt-1">
                  {type && (
                    <span data-tech={type} className="grid size-6 place-items-center rounded-md border">
                      <TypeIcon type={type} className="size-3.5" />
                    </span>
                  )}
                  {row.category}
                </dt>
                {both ? [cell("commercial"), cell("deakin")] : cell(view)}
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
