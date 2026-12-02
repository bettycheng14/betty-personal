/**
 * Tech types: every tag on the site gets a colour and icon by its type.
 * Types follow the rows of the tech stack table in lib/site.ts, so a tech
 * listed there is typed automatically. EXTRA covers tags that only appear
 * on roles or projects. Colours live in app/globals.css (--t-<id>-fg/bg).
 */
import { stack } from "./site";

export type TechType = "lang" | "framework" | "data" | "api" | "devops" | "test";

export const techTypes: { id: TechType; label: string; row: string }[] = [
  { id: "lang", label: "Languages", row: "Languages" },
  { id: "framework", label: "Frameworks", row: "Frameworks" },
  { id: "data", label: "Data", row: "Data" },
  { id: "api", label: "APIs & security", row: "APIs & security" },
  { id: "devops", label: "DevOps & cloud", row: "DevOps & cloud" },
  { id: "test", label: "Testing & quality", row: "Testing & quality" },
];

/** Tags not spelled the same way in the stack table. */
const EXTRA: Record<string, TechType> = {
  "node.js": "framework",
  express: "framework",
  ejs: "framework",
  magento: "framework",
  rest: "api",
  stripe: "api",
  swagger: "api",
  kubernetes: "devops",
  gke: "devops",
  aks: "devops",
  "cloud run": "devops",
  "cloud build": "devops",
  "aws s3": "devops",
  "ci/cd": "devops",
  kql: "data",
  oop: "lang",
  "design patterns": "lang",
};

/** "Magento (MVC)" → "magento", "Swagger / OpenAPI" → "swagger". */
function key(name: string) {
  return name.toLowerCase().replace(/\(.*?\)/g, "").split(" / ")[0].trim();
}

const TABLE: Record<string, TechType> = (() => {
  const map: Record<string, TechType> = {};
  for (const t of techTypes) {
    const row = stack.find((r) => r.category === t.row);
    for (const name of [...(row?.commercial ?? []), ...(row?.deakin ?? [])]) map[key(name)] = t.id;
  }
  return { ...map, ...EXTRA };
})();

/** The type of a tag, or null if it isn't typed (shown neutral). */
export function typeOf(name: string): TechType | null {
  return TABLE[key(name)] ?? null;
}

export function typeOfRow(category: string): TechType | null {
  return techTypes.find((t) => t.row === category)?.id ?? null;
}
