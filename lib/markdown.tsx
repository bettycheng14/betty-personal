/**
 * Tiny Markdown renderer for project write-ups (no dependency).
 * Supports: # / ## headings (as h2), ### (as h3), "-" or "*" lists, "1." lists, paragraphs,
 * `inline code`, **bold** and [links](url). HTML comments are dropped.
 * Anything fancier belongs in a real Markdown library.
 */
import type { ReactNode } from "react";
import ExternalLink from "@/components/ExternalLink";

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyBase}-${i++}`;
    if (tok.startsWith("`")) {
      out.push(
        <code key={key} className="rounded bg-sky-soft px-1 py-0.5 font-mono text-[0.9em] text-ink">
          {tok.slice(1, -1)}
        </code>,
      );
    } else if (tok.startsWith("**")) {
      out.push(
        <strong key={key} className="font-semibold text-ink">
          {tok.slice(2, -2)}
        </strong>,
      );
    } else {
      const [, label, href] = tok.match(/\[([^\]]+)\]\(([^)]+)\)/) ?? [];
      const cls = "text-accent underline decoration-sky underline-offset-2";
      out.push(
        /^https?:/.test(href) ? (
          <ExternalLink key={key} href={href} className={cls}>
            {label}
          </ExternalLink>
        ) : (
          <a key={key} href={href} className={cls}>
            {label}
          </a>
        ),
      );
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source }: { source: string }) {
  const lines = source.replace(/<!--[\s\S]*?-->/g, "").split("\n");
  const blocks: ReactNode[] = [];
  let para: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let k = 0;

  const flushPara = () => {
    if (para.length) {
      const key = `p${k++}`;
      blocks.push(
        <p key={key} className="text-[15px] leading-relaxed text-ink">
          {inline(para.join(" "), key)}
        </p>,
      );
      para = [];
    }
  };
  const flushList = () => {
    if (list) {
      const key = `l${k++}`;
      const Tag = list.ordered ? "ol" : "ul";
      blocks.push(
        <Tag key={key} className={`grid gap-1.5 pl-5 text-[15px] leading-relaxed ${list.ordered ? "list-decimal" : "list-disc"}`}>
          {list.items.map((it, i) => (
            <li key={i}>{inline(it, `${key}-${i}`)}</li>
          ))}
        </Tag>,
      );
      list = null;
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    const bullet = line.match(/^[-*]\s+(.*)$/);
    const numbered = line.match(/^\d+\.\s+(.*)$/);
    if (!line) {
      flushPara();
      flushList();
    } else if (heading) {
      flushPara();
      flushList();
      const key = `h${k++}`;
      blocks.push(
        heading[1].length <= 2 ? (
          <h2 key={key} className="mt-4 text-lg font-semibold tracking-tight">
            {inline(heading[2], key)}
          </h2>
        ) : (
          <h3 key={key} className="mt-2 font-semibold">
            {inline(heading[2], key)}
          </h3>
        ),
      );
    } else if (bullet || numbered) {
      flushPara();
      const ordered = Boolean(numbered);
      if (list && list.ordered !== ordered) flushList();
      list ??= { ordered, items: [] };
      list.items.push((bullet ?? numbered)![1]);
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();
  return <div className="grid gap-3">{blocks}</div>;
}
