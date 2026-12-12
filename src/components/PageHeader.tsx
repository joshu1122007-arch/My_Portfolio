import { ArrowLeft } from "lucide-react";
import { handleRouteClick } from "../lib/router";

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
}

export function PageHeader({ kicker, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80 py-14 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid-bg [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_50%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 -top-24 h-64 w-64 rounded-full bg-red-600/15 dark:bg-red-600/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={handleRouteClick("/")}
          className="inline-flex min-h-[36px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 transition-colors hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Overview</span>
        </a>

        <p className="mt-5 font-mono text-xs uppercase tracking-widest text-red-600 dark:text-red-500">
          {kicker}
        </p>

        <h1 className="mt-2 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold uppercase leading-[0.95] tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
          {title}
        </h1>

        <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      </div>
    </section>
  );
}
