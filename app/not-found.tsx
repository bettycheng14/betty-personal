import type { Metadata } from "next";
import Link from "next/link";
import { notFoundPage, profile } from "@/lib/site";
import SkyBackground from "@/components/SkyBackground";
import CloudShape from "@/components/CloudShape";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: `Page not found · ${profile.name}`,
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="relative isolate flex min-h-screen flex-col bg-gradient-to-b from-sky-top to-bg">
      <SkyBackground />
      <div className="mx-auto flex w-full max-w-[1120px] justify-end px-4 pt-4 sm:px-6 lg:px-10">
        <ThemeToggle />
      </div>
      <main className="mx-auto flex w-full max-w-[640px] flex-1 flex-col items-center justify-center px-4 pb-32 text-center">
        <CloudShape variant="puff" className="cloud-drift w-40 drop-shadow-sm" />
        <p className="mt-6 font-mono text-sm text-accent">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{notFoundPage.title}</h1>
        <p className="mt-3 max-w-[46ch] text-muted">{notFoundPage.body}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          <Link href="/" className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent">
            Back to home
          </Link>
          <Link
            href="/#deakin"
            className="rounded-full border-[1.5px] border-line bg-surface px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent"
          >
            See projects
          </Link>
        </div>
      </main>
    </div>
  );
}
