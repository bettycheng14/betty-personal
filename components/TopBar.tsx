"use client";

import { useEffect, useState } from "react";
import ExternalLink from "./ExternalLink";
import ThemeToggle from "./ThemeToggle";

/**
 * Slim bar that slides in once the hero has scrolled away, so the name,
 * theme toggle, LinkedIn and "Email me" are always one click away.
 * No section links: the progress rail handles navigation.
 */
export default function TopBar({ name, email, linkedin }: { name: string; email: string; linkedin: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div
      inert={!shown}
      className={`fixed inset-x-0 top-0 z-20 border-b-[1.5px] border-line bg-surface/85 backdrop-blur transition-transform duration-200 ${
        shown ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-2 px-4 py-2.5 sm:gap-4 sm:px-6 lg:px-10">
        <a href="#top" className="truncate font-display text-base font-semibold sm:text-lg">
          {name}
        </a>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <ExternalLink
            href={linkedin}
            className="rounded-full border-[1.5px] border-line bg-surface px-3 py-1.5 text-sm font-semibold transition-colors hover:border-accent sm:px-4"
          >
            LinkedIn ↗
          </ExternalLink>
          <a
            href={`mailto:${email}`}
            className="rounded-full bg-accent px-3 py-1.5 text-sm font-semibold text-on-accent sm:px-4"
          >
            Email me
          </a>
        </div>
      </div>
    </div>
  );
}
