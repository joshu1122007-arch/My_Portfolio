import { ArrowUp } from "lucide-react";
import { portfolioData } from "../data.js";
import { handleRouteClick } from "../lib/router";

export function Footer() {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/80 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
          {portfolioData.footer.copyright}
        </p>

        <nav
          aria-label="Footer page links"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
        >
          <a
            href="/"
            onClick={handleRouteClick("/")}
            className="whitespace-nowrap transition-colors hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
          >
            Overview
          </a>
          {portfolioData.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleRouteClick(item.href)}
              className="whitespace-nowrap transition-colors hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-red-500/50 hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
