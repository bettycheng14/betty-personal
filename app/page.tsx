import ExternalLink from "@/components/ExternalLink";
import {
  contact,
  education,
  experience,
  links,
  highlights,
  lookup,
  lookupTopics,
  profile,
  backToTopLabel,
  progressSections,
  stack,
  year,
} from "@/lib/site";
import Link from "next/link";
import { getProjects } from "@/lib/projects";
import { projectId, projectSource, roleId, roleSource, stackSources } from "@/lib/lookup";
import TechLookup from "@/components/TechLookup";
import ScrollProgress from "@/components/ScrollProgress";
import SkyBackground from "@/components/SkyBackground";
import CopyEmail from "@/components/CopyEmail";
import TopBar from "@/components/TopBar";
import ThemeToggle from "@/components/ThemeToggle";
import TechChip from "@/components/TechChip";
import TechStack from "@/components/TechStack";

/*
 * Split hero (intro + tech lookup) above one centred column, chosen
 * 2 Dec 2026 after the sticky left panel was removed.
 * Clean-up (2 Dec 2026): sections are separated by whitespace and a thin
 * divider; only projects and the CKLY highlight are boxed. Blue is kept for
 * links, buttons, dates and the current section; tags are neutral.
 */

const section = "scroll-mt-20";
/** Every content box: white on the tinted page, thin border, soft shadow. */
const box = "rounded-tile border-[1.5px] border-line bg-surface shadow-soft";
const h2 = "mb-4 text-[22px] font-semibold tracking-tight";
const date = "font-mono text-xs leading-7 text-accent";

/** Bolds **marked phrases** and figures like "30%" and "10+" so key points stand out. */
function Figures({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\d+%|\d+\+)/).map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-ink">
            {part.replace(/^\*\*|\*\*$/g, "")}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default function Home() {
  const projects = getProjects();
  const sources = [...experience.map(roleSource), ...projects.map(projectSource)];
  const fallbacks = stackSources(stack);

  return (
    <div id="top" tabIndex={-1} className="outline-none">
      <TopBar name={profile.name} email={links.email} linkedin={links.linkedin} />

      {/* Hero: intro on the left, lookup on the right (stacked on phones) */}
      <header id="hero" className="relative isolate bg-gradient-to-b from-sky-top to-bg">
        <SkyBackground />
        <div className="mx-auto flex max-w-[1120px] justify-end px-4 pt-4 sm:px-6 lg:px-10">
          <ThemeToggle />
        </div>
        <div className="mx-auto grid max-w-[1120px] items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] px-4 pb-20 pt-6 sm:px-6 lg:px-10 lg:pb-24 lg:pt-12">
          <div>
            <h1 className="font-display text-5xl font-semibold leading-none lg:text-6xl">{profile.name}</h1>
            <p className="mt-2 text-sm text-muted">{profile.legalName}</p>
            <p className="mt-4 font-mono text-sm text-accent">
              {profile.role} · {profile.location}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full border-[1.5px] border-line bg-surface px-3 py-1.5 text-sm font-medium">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {profile.availability}
            </p>
            <p className="mt-4 max-w-[52ch] text-muted">
              {profile.pitch.map((p, i) =>
                "strong" in p ? (
                  <strong key={i} className="font-semibold text-ink">
                    {p.text}
                  </strong>
                ) : (
                  <span key={i}>{p.text}</span>
                ),
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a className="rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent" href={`mailto:${links.email}`}>
                Email me
              </a>
              <ExternalLink className="rounded-full border-[1.5px] border-line bg-surface px-4 py-2.5 text-sm font-semibold" href={links.linkedin}>
                LinkedIn ↗
              </ExternalLink>
              <ExternalLink className="rounded-full border-[1.5px] border-line bg-surface px-4 py-2.5 text-sm font-semibold" href={links.github}>
                GitHub ↗
              </ExternalLink>
              {links.resume && (
                <a className="rounded-full border-[1.5px] border-line bg-surface px-4 py-2.5 text-sm font-semibold" href={links.resume} download>
                  Résumé (PDF)
                </a>
              )}
            </div>
          </div>
          <div>
            <TechLookup
              sources={sources}
              fallbacks={fallbacks}
              topics={lookupTopics}
              label={lookup.label}
              placeholder={lookup.placeholder}
              quickPicks={lookup.quickPicks}
              emptyHint={lookup.emptyHint}
              emptySuggestions={lookup.emptySuggestions}
            />
          </div>
        </div>
      </header>

      {/* One centred column, in the order recruiters read */}
      <main className="mx-auto grid w-full max-w-[1120px] gap-10 px-4 pb-16 pt-6 sm:px-6 lg:px-10 lg:pt-8">
        <section id="highlights" className={section} aria-labelledby="highlights-title">
          <h2 id="highlights-title" className={h2}>Highlights</h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {highlights.map((h) => (
              <li key={h.title}>
                <a href={`#${roleId(h)}`} className={`block h-full p-4 transition-colors hover:border-sky ${box}`}>
                  <p className="font-semibold leading-snug text-accent">{h.title}</p>
                  <p className="mt-1.5 text-sm text-muted">
                    <Figures text={h.label} />
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-muted">{h.company} →</p>
                </a>
              </li>
            ))}
          </ul>
        </section>


        <section id="experience" className={section}>
          <h2 className={h2}>Commercial experience</h2>
          {/* One box holding a vertical timeline (latest first). No box per role. */}
          <div className={`p-5 sm:p-7 ${box}`}>
            <ol>
            {experience.map((r) => (
              <li key={roleId(r)} id={roleId(r)} className="lookup-target group/role relative rounded-xl pb-9 pl-9 last:pb-0">
                {/* rail: line down to the next role, and a hollow dot (none filled: no role is current) */}
                <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-6 w-0.5 rounded-full bg-line group-last/role:hidden" />
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1 size-4 rounded-full border-[3px] border-accent bg-surface"
                />
                <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-x-10">
                <div>
                  <p className={date}>
                    {year(r.start)} – {year(r.end)}
                  </p>
                  <h3 className="font-semibold">
                    {r.title}
                    <span className="font-medium text-muted">
                      <span className="lg:hidden"> · </span>
                      <span className="lg:mt-1 lg:block lg:text-sm lg:leading-snug">
                        {r.company}
                        {r.context && `, ${r.context}`}
                      </span>
                    </span>
                  </h3>
                </div>
                <div>
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[15px] lg:mt-0">
                    {r.points.map((p) => (
                      <li key={p}>
                        <Figures text={p} />
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {r.stack.map((s) => (
                      <TechChip key={s} name={s} />
                    ))}
                  </ul>
                </div>
                </div>
              </li>
            ))}
            </ol>
          </div>
        </section>

        <section id="deakin" className={section}>
          <h2 className={h2}>Academic projects</h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((p) => (
              <article key={p.slug} id={projectId(p.slug)} className={`lookup-target flex flex-col gap-1.5 p-4 ${box} ${p.featured ? "sm:col-span-2 xl:col-span-3" : ""}`}>
                <p className="text-xs leading-snug text-muted">
                  <span className="font-mono font-semibold text-accent">{p.unit}</span>
                  {p.unitName && <> · {p.unitName}</>}
                  <span className="whitespace-nowrap"> · {p.team}</span>
                </p>
                <h3 className="text-[17px] font-semibold">
                  <Link href={`/projects/${p.slug}`} className="hover:text-accent hover:underline">
                    {p.title}
                  </Link>
                </h3>
                <p className="max-w-[75ch] text-sm text-muted">{p.summary}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <TechChip key={s} name={s} />
                  ))}
                </ul>
                <p className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-2">
                  <Link href={`/projects/${p.slug}`} className="border-b-[1.5px] border-sky font-mono text-sm font-semibold text-accent">
                    Details →
                  </Link>
                  {p.links.map((l) => (
                    <ExternalLink key={l.href} href={l.href} className="border-b-[1.5px] border-sky font-mono text-sm text-accent">
                      {l.label} ↗
                    </ExternalLink>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className={`lookup-target ${section}`}>
          <h2 className={h2}>Tech stack</h2>
          <div className={`p-5 sm:p-6 ${box}`}>
            <TechStack rows={stack} />
          </div>
        </section>

        <section id="education" className={section}>
          <h2 className={h2}>Education</h2>
          <ol className={`grid gap-4 p-5 ${box}`}>
            {education.map((e) => (
              <li key={e.degree} className="grid gap-1 sm:grid-cols-[96px_1fr] sm:gap-4">
                <p className={date}>
                  {e.start} – {e.end}
                </p>
                <div>
                  <h3 className="font-semibold">{e.degree}</h3>
                  <p className="text-sm text-muted">{e.school}</p>
                  {"note" in e && <p className="mt-1 text-sm font-medium text-accent">{e.note}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className={section}>
          <h2 className={h2}>{contact.heading}</h2>
          <div className={`p-6 ${box}`}>
          <p className="text-2xl font-semibold tracking-tight">{contact.line}</p>
          <p className="mb-4 text-sm text-muted">{contact.sub}</p>
          <div className="flex flex-wrap gap-2.5">
            <a className="rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent" href={`mailto:${links.email}`}>
              {links.email}
            </a>
            <CopyEmail email={links.email} />
            <ExternalLink className="rounded-full border-[1.5px] border-line bg-surface px-4 py-2.5 text-sm font-semibold" href={links.linkedin}>
              LinkedIn ↗
            </ExternalLink>
          </div>
          </div>
        </section>
      </main>

      <footer className="px-4 pb-10 text-center font-mono text-xs text-muted">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>

      <ScrollProgress sections={progressSections} backToTopLabel={backToTopLabel} />
    </div>
  );
}
