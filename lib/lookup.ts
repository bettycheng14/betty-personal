/**
 * Tech lookup logic. Pure functions, safe on server and client.
 * Evidence is derived from roles and projects; nothing is written by hand.
 */
import type { Role } from "./site";
import { year } from "./site";

export type Kind = "commercial" | "deakin";

export type Source = {
  id: string; // DOM id of the card on the page
  kind: Kind;
  heading: string;
  meta: string;
  sentences: string[];
  stack: string[];
};

export type Hit = { source: Source; evidence: string };

/** `terms` are matched in text; `aliases` are other names people type for the same topic. */
export type Topic = { label: string; terms: string[]; aliases?: string[] };

export type Result = { label: string; terms: string[]; commercial: Hit[]; deakin: Hit[] };

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function roleId(r: Pick<Role, "company" | "start">) {
  return `role-${slugify(r.company)}-${r.start}`;
}

export function projectId(slug: string) {
  return `project-${slug}`;
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Matches any term as a whole word ("java" does not match "javascript").
 * Group 1 is the boundary character before the term (or ""), group 2 the
 * term itself. No lookbehind, so it also works on Safari before 16.4.
 */
export function termsRegex(terms: string[], flags = "i") {
  const body = terms
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map(escapeRe)
    .join("|");
  return new RegExp(`(^|[^a-z0-9])(${body})(?![a-z0-9])`, flags);
}

/**
 * A topic label or alias → that whole topic (e.g. "k8s" → Kubernetes).
 * Any other word searches for itself, so "GraphQL" stays GraphQL.
 */
export function resolve(query: string, topics: Topic[]): Topic | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  const topic = topics.find((t) => t.label.toLowerCase() === q || t.aliases?.includes(q));
  return topic ?? { label: query.trim(), terms: [q] };
}

function evidenceFor(src: Source, re: RegExp): string | null {
  const sentence = src.sentences.find((s) => re.test(s));
  if (sentence) return sentence;
  const chips = src.stack.filter((s) => re.test(s));
  if (chips.length) return `Stack: ${chips.join(", ")}`;
  return re.test(src.heading) ? src.sentences[0] ?? src.heading : null;
}

/**
 * `fallbacks` (the tech stack table) are only used for a group that found
 * no role or project, so a listed skill is never reported as missing.
 */
export function search(query: string, sources: Source[], topics: Topic[], fallbacks: Source[] = []): Result | null {
  const topic = resolve(query, topics);
  if (!topic) return null;
  const re = termsRegex(topic.terms);
  const collect = (list: Source[]) =>
    list.flatMap((source) => {
      const evidence = evidenceFor(source, re);
      return evidence ? [{ source, evidence }] : [];
    });
  const hits = collect(sources);
  const group = (kind: Kind) => {
    const found = hits.filter((h) => h.source.kind === kind);
    return found.length ? found : collect(fallbacks.filter((f) => f.kind === kind));
  };
  return { label: topic.label, terms: topic.terms, commercial: group("commercial"), deakin: group("deakin") };
}

/* ---------- building sources (server side) ---------- */

export function roleSource(r: Role): Source {
  return {
    id: roleId(r),
    kind: "commercial",
    heading: `${r.title} · ${r.company}`,
    meta: `${year(r.start)} – ${year(r.end)}`,
    sentences: r.points.map((p) => p.replace(/\*\*/g, "")),
    stack: [...r.stack],
  };
}

/** The tech stack table as two fallback sources, linking to #stack. */
export function stackSources(rows: { category: string; commercial: string[]; deakin: string[] }[]): Source[] {
  return (["commercial", "deakin"] as const).map((kind) => ({
    id: "stack",
    kind,
    heading: "Tech stack",
    meta: kind === "commercial" ? "paid work" : "Deakin",
    sentences: rows.filter((r) => r[kind].length).map((r) => `${r.category}: ${r[kind].join(", ")}`),
    stack: [],
  }));
}

/** Turns a project's summary and Markdown body into plain sentences. */
export function projectSource(p: {
  slug: string;
  title: string;
  unit: string;
  unitName?: string;
  team: string;
  summary: string;
  stack: string[];
  body: string;
}): Source {
  const bodyLines = p.body
    .replace(/<!--[\s\S]*?-->/g, "")
    .split("\n")
    .map((l) =>
      l
        .replace(/^\s*(?:[-*]|\d+\.)\s+/, "")
        .replace(/^#+\s*/, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // keep link text, drop the URL
        .replace(/[`*]/g, "")
        .trim(),
    )
    .filter((l) => l.length > 20);
  return {
    id: projectId(p.slug),
    kind: "deakin",
    heading: p.title,
    meta: p.unitName ? `${p.unit} · ${p.unitName}` : `${p.unit} · ${p.team}`,
    sentences: [...p.summary.replace(/\.\s+/g, ".\n").split("\n"), ...bodyLines],
    stack: p.stack,
  };
}
