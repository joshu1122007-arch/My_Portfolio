import { ArrowRight, Download, Mail } from "lucide-react";
import { portfolioData } from "../data.js";

export function Hero() {
  const { hero } = portfolioData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80"
    >
      {/* Lightweight grid and subtle gradient glow background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid-bg [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-80 w-80 sm:h-[420px] sm:w-[420px] rounded-full bg-blue-500/15 dark:bg-blue-500/12 blur-3xl hero-glow-animate"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Primary typographic anchor */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs sm:text-sm tracking-wide text-blue-600 dark:text-blue-400">
              {hero.kicker}
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-[clamp(2.4rem,4.8vw,4rem)] font-bold leading-[1.08] tracking-tight text-zinc-900 dark:text-zinc-50 text-balance"
            >
              {hero.name}
            </h1>

            <p className="mt-5 max-w-2xl font-display text-xl sm:text-2xl font-medium leading-snug text-zinc-700 dark:text-zinc-200 text-balance">
              {hero.tagline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {hero.intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={hero.primaryCta.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-offset-zinc-950"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-400 dark:hover:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Mail className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                <span>{hero.secondaryCta.label}</span>
              </a>

              <a
                href={hero.resumeCta.href}
                download="Anthony_Joshua_L_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent px-5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-blue-500/60 dark:hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{hero.resumeCta.label}</span>
              </a>
            </div>
          </div>

          {/* Minimal architectural schematic visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                <span>{hero.visualCard.topLeft}</span>
                <span>{hero.visualCard.topRight}</span>
              </div>

              <div className="py-6">
                <svg
                  viewBox="0 0 360 220"
                  role="img"
                  aria-label="Abstract geometric neural network diagram representing AI and software engineering"
                  className="h-auto w-full"
                >
                  {/* Structural grid arcs */}
                  <g
                    className="stroke-zinc-200 dark:stroke-zinc-800"
                    strokeWidth="1"
                    fill="none"
                  >
                    <rect x="20" y="20" width="320" height="180" rx="10" />
                    <line x1="20" y1="110" x2="340" y2="110" strokeDasharray="3 4" />
                    <line x1="180" y1="20" x2="180" y2="200" strokeDasharray="3 4" />
                  </g>

                  {/* Connections between layers */}
                  <g
                    className="stroke-zinc-300 dark:stroke-zinc-700"
                    strokeWidth="1.25"
                    fill="none"
                  >
                    <line x1="72" y1="62" x2="180" y2="56" />
                    <line x1="72" y1="62" x2="180" y2="110" />
                    <line x1="72" y1="110" x2="180" y2="56" />
                    <line x1="72" y1="110" x2="180" y2="110" />
                    <line x1="72" y1="110" x2="180" y2="164" />
                    <line x1="72" y1="158" x2="180" y2="110" />
                    <line x1="72" y1="158" x2="180" y2="164" />

                    <line x1="180" y1="56" x2="288" y2="84" />
                    <line x1="180" y1="110" x2="288" y2="84" />
                    <line x1="180" y1="110" x2="288" y2="136" />
                    <line x1="180" y1="164" x2="288" y2="136" />
                  </g>

                  {/* Highlighted primary path */}
                  <path
                    d="M 72 110 L 180 56 L 288 84"
                    fill="none"
                    className="stroke-blue-600 dark:stroke-blue-400"
                    strokeWidth="2"
                  />

                  {/* Input Layer */}
                  <g className="fill-white dark:fill-zinc-950 stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.75">
                    <circle cx="72" cy="62" r="9" />
                    <circle cx="72" cy="110" r="9" className="stroke-blue-600 dark:stroke-blue-400" />
                    <circle cx="72" cy="158" r="9" />
                  </g>

                  {/* Hidden Layer */}
                  <g className="fill-white dark:fill-zinc-950 stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.75">
                    <circle cx="180" cy="56" r="10" className="stroke-blue-600 dark:stroke-blue-400" />
                    <circle cx="180" cy="110" r="10" />
                    <circle cx="180" cy="164" r="10" />
                  </g>

                  {/* Output Layer */}
                  <g className="fill-white dark:fill-zinc-950 stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.75">
                    <circle cx="288" cy="84" r="10" className="fill-blue-600/15 dark:fill-blue-400/15 stroke-blue-600 dark:stroke-blue-400" />
                    <circle cx="288" cy="136" r="10" />
                  </g>
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 dark:border-zinc-800 pt-4 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                <span>{hero.visualCard.bottomLeft}</span>
                <span className="tabular-nums text-zinc-900 dark:text-zinc-200">
                  {hero.visualCard.bottomRight}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
