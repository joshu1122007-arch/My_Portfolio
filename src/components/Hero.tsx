import { type PointerEvent, useEffect, useState } from "react";
import { ArrowRight, Download, FileText, Mail } from "lucide-react";
import { portfolioData } from "../data.js";
import { handleMagneticMove, resetMagneticMove } from "../lib/motion";
import { handleRouteClick } from "../lib/router";

function AnimatedCounter({ value }: { value: string }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const match = value.match(/^(\D*)(\d+)(.*)$/);
    if (reduced || !match) {
      setDisplay(value);
      return;
    }

    const prefix = match[1];
    const numStr = match[2];
    const suffix = match[3];
    const target = Number.parseInt(numStr, 10);
    const padLength = numStr.startsWith("0") ? numStr.length : 0;
    const startVal = target > 1900 ? target - 45 : 0;

    let rafId = 0;
    const duration = 850;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      const formatted = padLength
        ? String(current).padStart(padLength, "0")
        : String(current);
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value]);

  return <>{display}</>;
}

interface HeroProps {
  onOpenResume?: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const { hero } = portfolioData;
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const y = Math.min(360, Math.max(0, window.scrollY));
      setScrollOffset(y);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handlePortraitMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 7,
      mx: px * 100,
      my: py * 100,
    });
  };

  const resetPortraitTilt = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80"
    >
      {/* Subtle architectural grid and crimson radial glow with scroll parallax */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(0, ${scrollOffset * 0.08}px, 0)`,
        }}
        className="pointer-events-none absolute inset-0 hero-grid-bg [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000_55%,transparent_100%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(-50%, ${scrollOffset * 0.14}px, 0)`,
        }}
        className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 sm:h-[460px] sm:w-[460px] rounded-full bg-red-600/18 dark:bg-red-600/20 blur-3xl hero-glow-animate will-change-transform"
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

        {/* Bold condensed crimson masthead with subtle depth parallax */}
        <div
          className="pt-5 sm:pt-6 will-change-transform"
          style={{
            transform: `translate3d(0, ${scrollOffset * 0.05}px, 0)`,
          }}
        >
          <p
            aria-hidden="true"
            style={{ animationDelay: "40ms" }}
            className="hero-stagger font-display text-[clamp(3.75rem,14vw,10.5rem)] font-bold uppercase leading-[0.84] tracking-tight text-center select-none bg-gradient-to-b from-red-600 via-red-600 to-red-900/35 dark:from-red-600 dark:via-red-600 dark:to-red-950/40 bg-clip-text text-transparent"
          >
            {hero.masthead}
          </p>
        </div>

        {/* 3-Column Editorial Hero Split */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:gap-8">
          {/* Left Column: Greeting, Condensed Name, Role, Intro & CTAs */}
          <div className="md:col-span-7 lg:col-span-5">
            <p
              style={{ animationDelay: "90ms" }}
              className="hero-stagger font-sans text-base sm:text-lg italic text-zinc-700 dark:text-zinc-300"
            >
              {hero.greeting}
            </p>

            <h1
              id="hero-heading"
              style={{ animationDelay: "140ms" }}
              className="hero-stagger mt-1.5 font-display text-[clamp(2.9rem,5.4vw,4.6rem)] font-bold uppercase leading-[0.94] tracking-tight text-zinc-950 dark:text-zinc-50 text-balance"
            >
              {hero.name}
            </h1>

            <p
              style={{ animationDelay: "190ms" }}
              className="hero-stagger mt-3 font-mono text-xs sm:text-sm uppercase tracking-wider text-red-600 dark:text-red-500 font-medium"
            >
              {hero.roleLine}
            </p>

            <p
              style={{ animationDelay: "240ms" }}
              className="hero-stagger mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
            >
              {hero.intro}
            </p>

            <div
              style={{ animationDelay: "290ms" }}
              className="hero-stagger mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href={hero.primaryCta.href}
                onClick={handleRouteClick(hero.primaryCta.href)}
                onPointerMove={(e) => handleMagneticMove(e, 4.5)}
                onPointerLeave={resetMagneticMove}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-red-600 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-red-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-offset-[#08080a]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={hero.secondaryCta.href}
                onClick={handleRouteClick(hero.secondaryCta.href)}
                onPointerMove={(e) => handleMagneticMove(e, 3.5)}
                onPointerLeave={resetMagneticMove}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#111114] px-5 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-red-500/50 hover:bg-zinc-100 dark:hover:bg-zinc-900 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <Mail className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                <span>{hero.secondaryCta.label}</span>
              </a>

              {onOpenResume ? (
                <button
                  type="button"
                  onClick={onOpenResume}
                  onPointerMove={(e) => handleMagneticMove(e, 3.5)}
                  onPointerLeave={resetMagneticMove}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-800 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-[transform,border-color,color] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Preview Resume</span>
                </button>
              ) : (
                <a
                  href={hero.resumeCta.href}
                  download="Anthony_Joshua_L_Resume.pdf"
                  onPointerMove={(e) => handleMagneticMove(e, 3.5)}
                  onPointerLeave={resetMagneticMove}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-800 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-[transform,border-color,color] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{hero.resumeCta.label}</span>
                </a>
              )}
            </div>
          </div>

          {/* Center Column: Interactive 3D-Tilt Editorial Portrait Frame */}
          <div
            style={{ animationDelay: "180ms" }}
            className="hero-stagger md:col-span-5 lg:col-span-4"
          >
            <div
              onPointerMove={handlePortraitMove}
              onPointerLeave={resetPortraitTilt}
              onPointerCancel={resetPortraitTilt}
              style={{
                transform: `perspective(920px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
              className="group relative mx-auto max-w-[340px] lg:max-w-none transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-2xl bg-red-600/15 dark:bg-red-600/20 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-80"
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

                {/* Pointer spotlight sheen */}
                <div
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(circle 220px at ${tilt.mx}% ${tilt.my}%, rgba(239, 68, 68, 0.16), transparent 70%)`,
                  }}
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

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

          {/* Right Column: Tagline callout & 3 interactive highlight links */}
          <div
            style={{ animationDelay: "260ms" }}
            className="hero-stagger md:col-span-12 lg:col-span-3 flex flex-col justify-between gap-7"
          >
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

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {hero.highlights.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={handleRouteClick(item.href)}
                  className="group flex items-baseline justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800 py-3 px-1 transition-colors hover:border-red-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-200">
                    {item.label}
                  </span>
                  <span className="inline-flex items-baseline gap-1.5 font-display text-3xl font-bold leading-none tabular-nums text-red-600 dark:text-red-500 transition-transform duration-150 group-hover:-translate-x-0.5">
                    <AnimatedCounter value={item.value} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
