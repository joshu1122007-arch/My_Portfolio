import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { portfolioData } from "../data.js";
import {
  handleMagneticMove,
  handleSheenPointerMove,
  resetMagneticMove,
} from "../lib/motion";
import { buildReferralIntro, copyTextToClipboard } from "../lib/referralIntro";
import { handleRouteClick } from "../lib/router";
import { Reveal } from "./Reveal";

interface AboutSectionProps {
  standalone?: boolean;
}

export function AboutSection({ standalone = false }: AboutSectionProps) {
  const { about } = portfolioData;
  const [copiedIntro, setCopiedIntro] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyReferral = async () => {
    const ok = await copyTextToClipboard(buildReferralIntro());
    if (ok) {
      setCopiedIntro(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(
        () => setCopiedIntro(false),
        2200
      );
    }
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-zinc-200 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Left Bento Card: About Bio & Quick Facts */}
          <Reveal variant="left" className="lg:col-span-8 flex">
            <div
              onPointerMove={handleSheenPointerMove}
              className="sheen-card flex w-full flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-7 sm:p-9 transition-colors duration-200 hover:border-red-500/40"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs uppercase tracking-widest text-red-600 dark:text-red-500">
                    01. {about.heading}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyReferral}
                      title="Copy a crisp 3-line summary + links for referrals"
                      className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#08080a] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-700 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/50 hover:text-red-600 dark:hover:text-red-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    >
                      {copiedIntro ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-red-600 dark:text-red-400"
                            aria-hidden="true"
                          />
                          <span>Copied Intro</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Intro for Referrals</span>
                        </>
                      )}
                    </button>

                    {!standalone && (
                      <a
                        href="/about"
                        onClick={handleRouteClick("/about")}
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 whitespace-nowrap shrink-0 transition-colors hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
                      >
                        <span>Open About Page</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
                <h2
                  id="about-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50 text-balance"
                >
                  {about.lead}
                </h2>
                <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {about.bio}
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-7 sm:grid-cols-3">
                {about.quickFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium leading-snug text-zinc-900 dark:text-zinc-100">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Right Bento Card: Signature Crimson Statement Panel */}
          <Reveal variant="right" delayMs={80} className="lg:col-span-4 flex">
            <aside className="flex w-full flex-col justify-between rounded-xl bg-gradient-to-br from-red-600 via-red-700 to-red-950 p-7 sm:p-9 text-white transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5">
              <div>
                <span
                  aria-hidden="true"
                  className="block font-display text-5xl font-bold leading-none text-white/35"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-2 text-lg sm:text-xl font-medium leading-relaxed text-white/95">
                  {about.statementCard.quote}
                </blockquote>
                <p className="mt-6 font-sans text-base italic text-white/90">
                  {about.statementCard.signature}
                </p>
                <div className="mt-2 h-px w-20 bg-white/30" aria-hidden="true" />
              </div>

              <a
                href={about.statementCard.ctaHref}
                onClick={handleRouteClick(about.statementCard.ctaHref)}
                onPointerMove={(e) => handleMagneticMove(e, 3.5)}
                onPointerLeave={resetMagneticMove}
                className="group mt-8 inline-flex items-center justify-between gap-3 border-t border-white/20 pt-5 font-mono text-xs uppercase tracking-wider text-white/90 transition-[color,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
              >
                <span>{about.statementCard.ctaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </aside>
          </Reveal>
        </div>

        {/* Currently Exploring Momentum Strip */}
        {Array.isArray(about.currentlyExploring) &&
          about.currentlyExploring.length > 0 && (
            <Reveal delayMs={120}>
              <div
                onPointerMove={handleSheenPointerMove}
                className="sheen-card mt-6 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-red-600 dark:text-red-500">
                    Now · Currently Exploring
                  </p>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Ongoing Engineering Focus
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
                  {about.currentlyExploring.map((item) => (
                    <div
                      key={item.index}
                      className="flex flex-col justify-between border-l-2 border-red-600/70 dark:border-red-500/70 pl-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            {item.index} · {item.status}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-lg font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50">
                          {item.area}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
      </div>
    </section>
  );
}
