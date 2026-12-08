# Portfolio

Personal portfolio website built with **Next.js 15** (App Router, Turbopack), **React 19**, **TypeScript**, and **Tailwind CSS 4**. Fully static, light/dark themed, and ready for zero-config deployment on Vercel.

---

## Tech Stack

- **Framework:** Next.js `15.5.29` (App Router, Turbopack) + React `19.1.0`
- **Language & Styling:** TypeScript `5`, Tailwind CSS `4`
- **Content:** `gray-matter` (Markdown + YAML front matter) + custom lightweight Markdown renderer (`lib/markdown.tsx`)
- **Typography:** Self-hosted variable fonts via Fontsource (`Fredoka Variable`, `Instrument Sans Variable`, `JetBrains Mono Variable`)
- **Linting & Deployment:** ESLint `9` (`eslint-config-next`), Vercel

---

## Page Specification

### Routes

| Route | Source | Behaviour |
|---|---|---|
| `/` | `app/page.tsx` | Main portfolio page (statically rendered) |
| `/projects/[slug]` | `app/projects/[slug]/page.tsx` | Static project write-up generated from `content/projects/*.md` (`dynamicParams = false`) |
| `/opengraph-image` | `app/opengraph-image.tsx` | Dynamic `1200×630` PNG social share card |
| `/sitemap.xml` | `app/sitemap.ts` | Lists `/` and all `/projects/[slug]` routes |
| `/robots.txt` | `app/robots.ts` | Allows all crawlers and points to `/sitemap.xml` |
| `*` (404) | `app/not-found.tsx` | Cloud-themed not-found page (`noindex`) |

### Home Page Sections (`/`)

The home page pairs a two-column hero with a single centred content column (`max-w-[1120px]`), ordered as recruiters read:

1. **Sticky Top Bar** (`components/TopBar.tsx`)
   - Slides in automatically once `#hero` scrolls out of the viewport (`IntersectionObserver`).
   - Provides a `#top` anchor, theme toggle, LinkedIn link, and `Email me` CTA.
2. **Hero** (`#hero`)
   - Sky-gradient backdrop with clouds and night-mode stars (`components/SkyBackground.tsx`) plus a top-right theme toggle (`components/ThemeToggle.tsx`).
   - **Intro column:** display name, legal name, role & location, availability badge, career summary pitch, and primary action buttons (`Email me`, `LinkedIn`, `GitHub`, and optional `Résumé (PDF)`).
   - **Interactive Tech Lookup** (`components/TechLookup.tsx`, `lib/lookup.ts`): *"Has Betty used…?"* live search with quick picks (`CI/CD`, `Kubernetes`, `React`, `Payments`, `TypeScript`, `Cloud`), topic/alias matching (e.g. `k8s` → `Kubernetes`), whole-word boundary matching (`java` does not match `javascript`), evidence lines extracted from commercial roles and project write-ups, stack-table fallback, and anchor links that highlight matching cards (`.lookup-target`).
3. **Highlights** (`#highlights`)
   - Three summary cards linking directly to their corresponding entries in Commercial Experience.
4. **Commercial Experience** (`#experience`)
   - Single-card vertical timeline (most recent first).
   - Automatically bolds `**marked phrases**` and metrics (`30%`, `10+`), paired with category-tinted tech chips (`components/TechChip.tsx`).
5. **Academic Projects** (`#deakin`)
   - Responsive card grid (`1 → 2 → 3` columns; `featured: true` spans full width).
   - Displays unit code + full unit name (`deakinUnits`), team arrangement, summary, tech chips, `/projects/[slug]` details link, and external links.
6. **Tech Stack** (`#stack`, `components/TechStack.tsx`)
   - Categorised matrix comparing **Commercial** vs **Deakin** technologies across 6 categories (`Languages`, `Frameworks`, `Data`, `APIs & security`, `DevOps & cloud`, `Testing & quality`).
   - Includes an accessible `All` / `Commercial` / `Deakin` tab filter (`ArrowLeft`, `ArrowRight`, `Home`, `End` keyboard support) and category-coloured chips (`lib/tech.ts`).
7. **Education** (`#education`)
   - Chronological list of degrees and expected completion dates.
8. **Contact** (`#contact`)
   - Direct email link, one-click clipboard copy with visual/screen-reader confirmation (`components/CopyEmail.tsx`), and LinkedIn link.
9. **Reading Progress & Section Rail** (`components/ScrollProgress.tsx`)
   - **Desktop (`lg+`, `≥ 980px`):** fixed right-hand rail tracking scroll progress across sections (`#highlights` → `#contact`) plus a `Back to top` button.
   - **Mobile / tablet:** slim top reading-progress bar plus a floating `Back to top` button.

### Theme, Accessibility & Motion

- **Light / Dark Sky Theme:** follows `prefers-color-scheme` by default and persists manual overrides in `localStorage` (`theme`) via an inline pre-paint script in `app/layout.tsx` to avoid theme flash.
- **Keyboard Focus:** `:focus-visible:not([tabindex="-1"])` renders a high-contrast outline with a soft sky halo, while programmatic scroll targets (`tabindex="-1"`) omit focus rings.
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables smooth scrolling, animations, and transitions globally.

---

## Repository Structure

```text
app/                  Next.js App Router pages, metadata routes, global CSS, icon
components/           UI and interactive client components
content/projects/     Markdown project write-ups (one file per /projects/[slug])
lib/                  Site copy, tech lookup engine, tag typing, Markdown parser, project loader
public/               Static public assets (e.g. optional résumé PDF)
PLAN.md               Design decisions and implementation history
```

---

## Getting Started

### Prerequisites

- **Node.js** (v20 LTS recommended) and **npm**

### Local Development

```bash
npm install
npm run dev          # Start dev server at http://localhost:3000 (add `-- --port 3100` for port 3100)
npm run lint         # Run ESLint
npm run build        # Create production build (must pass before deploying)
npm run start        # Serve the production build locally
```

`next.config.ts` writes development output to `.next-dev/` and production builds to `.next/`, allowing `npm run dev` and `npm run build` to run side by side without conflicts.

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical base URL for metadata, `/sitemap.xml`, `/robots.txt`, and `/opengraph-image` (e.g. `https://bettycheng.dev`). On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically when unset; local builds fall back to `http://localhost:3100`. |

---

## Editing Content

### Site Copy & Data (`lib/site.ts`)

All copy, links, and section data live in `lib/site.ts`:

| Export | Controls |
|---|---|
| `profile` | Display name, legal name, role, location, availability badge, hero pitch, SEO metadata |
| `links` | Email, LinkedIn, GitHub, optional `resume` PDF path |
| `highlights` | Three highlight cards above the experience timeline |
| `experience` | Commercial roles (newest first); wrap key phrases in `**...**` to bold them |
| `stack` | Tech stack matrix (`Commercial` / `Deakin` columns); tag colours derive from each row |
| `deakinUnits` | Unit code → full unit name lookup for academic projects |
| `lookup`, `lookupTopics` | Search prompt, quick picks, aliases, and matching terms |
| `education`, `contact`, `notFoundPage` | Education list, contact copy, and 404 page copy |

- **Tag colours (`lib/tech.ts`):** tags listed in `stack` are coloured automatically by row. Tags used only on roles or projects can be mapped in `EXTRA`; unmapped tags render neutral.
- **Résumé button:** place a PDF **without a phone number** in `public/` (e.g. `public/Betty-Cheng-Resume.pdf`) and set `links.resume` to `"/Betty-Cheng-Resume.pdf"`.

### Adding a Project (`content/projects/<slug>.md`)

1. Create `content/projects/<slug>.md` (the filename becomes `/projects/<slug>`).
2. Add front matter (`title`, `unit`, `team`, and `summary` are required and validated at build time):

   ```markdown
   ---
   title: My project
   unit: SIT725
   team: individual        # or "team of 4"
   order: 7                # sort order (1 = first)
   featured: false         # true spans full grid width
   summary: One or two sentences shown on the card and project header.
   stack: [React, Express, MongoDB]
   links:
     - { label: Repo, href: "https://github.com/bettycheng14/my-project" }
   ---

   ## What I built

   Supports #, ##, ### headings, - / * / 1. lists, `inline code`, **bold**, and [links](https://…).
   ```

3. Run `npm run build` to verify front matter and static route generation.

---

## Deploying to Vercel

Deploys run from GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) with the Vercel CLI:

| Trigger | Result |
| --- | --- |
| Push to `main` | Production deployment |
| Pull request | Preview deployment (URL in the job summary) |
| **Actions → Deploy to Vercel → Run workflow** | Production deployment of the chosen branch |

One-time setup:
1. Create a token at [vercel.com/account/tokens](https://vercel.com/account/tokens).
2. In the GitHub repository, open **Settings → Secrets and variables → Actions** and add `VERCEL_TOKEN` (the token), `VERCEL_ORG_ID` (`orgId` from `.vercel/project.json`) and `VERCEL_PROJECT_ID` (`projectId` from `.vercel/project.json`). `.vercel/` comes from running `vercel link` locally.
3. If the Vercel project is also connected to this repository through Vercel's Git integration, turn that off (**Project → Settings → Git → Disconnect**) so each push doesn't deploy twice.

The workflow builds on GitHub, so it sets `NEXT_PUBLIC_SITE_URL` (default `https://betty-personal.vercel.app`) for canonical URLs, `/sitemap.xml`, `/robots.txt`, and `/opengraph-image`. When adding a custom domain, set a repository variable `SITE_URL` (**Settings → Secrets and variables → Actions → Variables**) to the new address and re-run the workflow.

Post-deploy checks:
- `https://<your-site>/sitemap.xml` includes `/` and every `/projects/<slug>`.
- `https://<your-site>/opengraph-image` renders the sky share card.

---

## Author & License

- **Author:** Betty Cheng ([GitHub](https://github.com/bettycheng14) · [LinkedIn](https://www.linkedin.com/in/yuen-yi-cheng-763131178/))
- **License:** Private personal portfolio (`"private": true`). All rights reserved.
