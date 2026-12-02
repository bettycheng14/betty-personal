import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { deakinUnits } from "./site";

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  unit: string;
  /** Full unit name from `deakinUnits`, or "" if the code isn't listed. */
  unitName: string;
  team: string;
  order: number;
  featured: boolean;
  summary: string;
  stack: string[];
  links: ProjectLink[];
  /** Raw Markdown body, rendered on /projects/[slug] in a later phase. */
  body: string;
};

const DIR = path.join(process.cwd(), "content", "projects");

function read(file: string): Project {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const need = ["title", "unit", "team", "summary"] as const;
  for (const k of need) {
    if (typeof data[k] !== "string") throw new Error(`content/projects/${file}: missing "${k}"`);
  }
  const links: unknown[] = Array.isArray(data.links) ? data.links : [];
  links.forEach((l, i) => {
    const ok = typeof l === "object" && l !== null && typeof (l as ProjectLink).label === "string" && typeof (l as ProjectLink).href === "string";
    if (!ok) throw new Error(`content/projects/${file}: links[${i}] needs a "label" and an "href"`);
  });
  return {
    slug: file.replace(/\.md$/, ""),
    title: data.title,
    unit: data.unit,
    unitName: deakinUnits[data.unit] ?? "",
    team: data.team,
    order: typeof data.order === "number" ? data.order : 99,
    featured: data.featured === true,
    summary: data.summary,
    stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
    links: links as ProjectLink[],
    body: content.trim(),
  };
}

/** All projects, sorted by `order`. Runs at build time only. */
export function getProjects(): Project[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(read)
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}
