import { useState } from "react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { portfolioData } from "../data.js";

export function Hero() {
  const { hero } = portfolioData;
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80"
    >
      {/* Subtle architectural grid and crimson radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid-bg [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 sm:h-[460px] sm:w-[460px] -translate-x-1/2 rounded-full bg-red-600/18 dark:bg-red-600/20 blur-3xl hero-glow-animate"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-10 lg:px-8">
        {/* Top micro-header row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800/80 pb-4 font-mono text-[11px] sm:text-xs uppercase tracking-widest">
          <span className="text-red-600 dark:text-red-500 font-medium">
            {hero.kickerLeft}
          </span>
          <span className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
            <span>{hero.kickerRight}</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
              className="text-red-600 dark:text-red-500"
            >
              <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
            </svg>
          </span>
        </div>

        {/* Bold condensed crimson masthead */}
        <div className="pt-5 sm:pt-6">
          <p
            aria-hidden="true"
            className="font-display text-[clamp(3.75rem,14vw,10.5rem)] font-bold uppercase leading-[0.84] tracking-tight text-center select-none bg-gradient-to-b from-red-600 via-red-600 to-red-900/35 dark:from-red-600 dark:via-red-600 dark:to-red-950/40 bg-clip-text text-transparent"
          >
            {hero.masthead}
          </p>
        </div>

        {/* 3-Column Editorial Hero Split */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:gap-8">
          {/* Left Column: Greeting, Condensed Name, Role, Intro & CTAs */}
          <div className="md:col-span-7 lg:col-span-5">
            <p className="font-sans text-base sm:text-lg italic text-zinc-700 dark:text-zinc-300">
              {hero.greeting}
            </p>

            <h1
              id="hero-heading"
              className="mt-1.5 font-display text-[clamp(2.9rem,5.4vw,4.6rem)] font-bold uppercase leading-[0.94] tracking-tight text-zinc-950 dark:text-zinc-50 text-balance"
            >
              {hero.name}
            </h1>

            <p className="mt-3 font-mono text-xs sm:text-sm uppercase tracking-wider text-red-600 dark:text-red-500 font-medium">
              {hero.roleLine}
            </p>

            <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {hero.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={hero.primaryCta.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-red-600 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-offset-[#08080a]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#111114] px-5 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-red-500/50 hover:bg-zinc-100 dark:hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <Mail className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                <span>{hero.secondaryCta.label}</span>
              </a>

              <a
                href={hero.resumeCta.href}
                download="Anthony_Joshua_L_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-800 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{hero.resumeCta.label}</span>
              </a>
            </div>
          </div>

          {/* Center Column: Editorial Portrait Frame */}
          <div className="md:col-span-5 lg:col-span-4">
            <div className="group relative mx-auto max-w-[340px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-2xl bg-red-600/15 dark:bg-red-600/20 blur-2xl"
              />

              <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-zinc-300 dark:border-zinc-800 bg-zinc-900">
                {!imgError ? (
                  <img
                    src={hero.portrait.src}
                    alt={hero.portrait.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-[38%_42%] scale-[1.34] origin-[38%_42%] contrast-[1.05] saturate-[0.94] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.38]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-red-900/40 to-zinc-950 font-display text-5xl font-bold text-zinc-100">
                    AJ
                  </div>
                )}

                {/* Measured scrim & subtle crimson tone blend for crisp legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080a] via-[#08080a]/20 to-red-950/15"
                />

                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 border-t border-white/10 px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-zinc-200">
                  <span>{hero.portrait.captionLeft}</span>
                  <span className="tabular-nums text-red-400">
                    {hero.portrait.captionRight}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Right Column: Tagline callout & 3 clean factual highlight rows */}
          <div className="md:col-span-12 lg:col-span-3 flex flex-col justify-between gap-7">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#111114] text-red-600 dark:text-red-500"
              >
                <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
                </svg>
              </span>
              <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {hero.tagline}
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {hero.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-3.5"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {item.label}
                  </dt>
                  <dd className="font-display text-3xl font-bold leading-none tabular-nums text-red-600 dark:text-red-500">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
