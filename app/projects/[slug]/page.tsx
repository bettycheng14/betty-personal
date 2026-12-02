import ExternalLink from "@/components/ExternalLink";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/projects";
import { links, profile } from "@/lib/site";
import { Markdown } from "@/lib/markdown";
import TechChip from "@/components/TechChip";
import ThemeToggle from "@/components/ThemeToggle";

/** Every project page is generated at build time from content/projects/*.md. */
export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title} · ${profile.name}`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title} · ${profile.name}`, description: p.summary, url: `/projects/${p.slug}`, type: "article", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
  };
}

const box = "rounded-tile border-[1.5px] border-line bg-surface shadow-soft";

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const all = getProjects();
  const i = all.findIndex((p) => p.slug === project.slug);
  const next = all[(i + 1) % all.length];

  return (
    <div className="min-h-screen">
      <header className="bg-gradient-to-b from-sky-top to-bg">
        <div className="mx-auto flex max-w-[760px] items-center justify-between gap-4 px-4 pt-5 sm:px-6">
          <Link href="/#deakin" className="text-sm font-semibold text-accent hover:underline">
            ← All projects
          </Link>
          <ThemeToggle />
        </div>
        <div className="mx-auto max-w-[760px] px-4 pb-10 pt-10 sm:px-6">
          <p className="text-sm text-muted">
            <span className="font-mono font-semibold text-accent">{project.unit}</span>
            {project.unitName && <> · {project.unitName}</>}
            <span className="whitespace-nowrap"> · {project.team}</span>
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h1>
          <p className="mt-3 max-w-[60ch] text-muted">{project.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech used">
            {project.stack.map((s) => (
              <TechChip key={s} name={s} />
            ))}
          </ul>
          {project.links.length > 0 && (
            <p className="mt-5 flex flex-wrap gap-2.5">
              {project.links.map((l) => (
                <ExternalLink
                  key={l.href}
                  href={l.href}
                  className="rounded-full border-[1.5px] border-line bg-surface px-4 py-2 text-sm font-semibold transition-colors hover:border-accent"
                >
                  {l.label} ↗
                </ExternalLink>
              ))}
            </p>
          )}
        </div>
      </header>

      <main className="mx-auto grid max-w-[760px] gap-8 px-4 pb-16 sm:px-6">
        {project.body && (
          <article className={`p-6 sm:p-8 ${box}`}>
            <Markdown source={project.body} />
          </article>
        )}

        <nav className="flex flex-wrap items-center justify-between gap-3 text-sm" aria-label="More projects">
          <Link href="/#deakin" className="font-semibold text-accent hover:underline">
            ← Back to all projects
          </Link>
          {next && next.slug !== project.slug && (
            <Link href={`/projects/${next.slug}`} className="font-semibold text-accent hover:underline">
              Next: {next.title} →
            </Link>
          )}
        </nav>

        <p className="text-sm text-muted">
          Want to talk about this project?{" "}
          <a href={`mailto:${links.email}`} className="font-semibold text-accent hover:underline">
            Email me
          </a>
          .
        </p>
      </main>

      <footer className="px-4 pb-10 text-center font-mono text-xs text-muted">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </div>
  );
}
