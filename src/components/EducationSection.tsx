import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { portfolioData } from "../data.js";
import { handleSheenPointerMove } from "../lib/motion";
import { handleRouteClick } from "../lib/router";
import { Reveal } from "./Reveal";

interface EducationSectionProps {
  standalone?: boolean;
}

export function EducationSection({
  standalone = false,
}: EducationSectionProps) {
  const { education } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [spineProgress, setSpineProgress] = useState(0.35);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setSpineProgress(1);
      return;
    }

    let rafId = 0;
    const updateSpine = () => {
      rafId = 0;
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const total = rect.height + vh * 0.45;
      const passed = vh * 0.78 - rect.top;
      const ratio = Math.min(1, Math.max(0.18, passed / Math.max(1, total)));
      setSpineProgress(ratio);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateSpine);
    };

    updateSpine();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-zinc-200 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal variant="left" className="lg:col-span-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-red-600 dark:text-red-500">
                03. {education.heading}
              </p>
              <h2
                id="education-heading"
                className="mt-1 font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50 text-balance"
              >
                {education.lead}
              </h2>

              <p className="mt-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Select any milestone to inspect coursework focus.
              </p>

              {!standalone && (
                <a
                  href="/education"
                  onClick={handleRouteClick("/education")}
                  className="mt-5 inline-flex min-h-[36px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
                >
                  <span>Open Education Page</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </Reveal>

          <div className="lg:col-span-8" ref={timelineRef}>
            <div className="relative">
              {/* Vertical timeline spine track */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-2 top-2 w-px bg-zinc-200 dark:bg-zinc-800"
              />
              {/* Scroll-driven crimson spine progress fill */}
              <div
                aria-hidden="true"
                style={{ transform: `scaleY(${spineProgress})` }}
                className="absolute bottom-2 left-2 top-2 w-px origin-top bg-red-600 dark:bg-red-500 transition-transform duration-150 ease-out"
              />

              <ol className="relative space-y-6 pl-7 sm:pl-9">
                {education.items.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const threshold = (idx + 0.35) / education.items.length;
                  const reached = spineProgress >= threshold || item.current;
                  return (
                    <li key={item.degree} className="relative">
                      <Reveal variant="right" delayMs={idx * 70}>
                        {/* Timeline node */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-7 sm:-left-9 top-5 flex h-4 w-4 items-center justify-center rounded-full border bg-zinc-50 dark:bg-[#08080a] transition-colors duration-200 ${
                            isActive || reached
                              ? "border-red-600 dark:border-red-500"
                              : "border-zinc-300 dark:border-zinc-700"
                          }`}
                        >
                          {(isActive || item.current) && (
                            <span className="node-ping absolute inset-0 rounded-full border border-red-600/70 dark:border-red-500/70" />
                          )}
                          <span
                            className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                              isActive || reached
                                ? "bg-red-600 dark:bg-red-500"
                                : "bg-zinc-400 dark:bg-zinc-600"
                            }`}
                          />
                        </span>

                        <button
                          type="button"
                          aria-expanded={isActive}
                          onClick={() => setActiveIndex(idx)}
                          onPointerMove={handleSheenPointerMove}
                          className={`sheen-card w-full rounded-lg border p-5 sm:p-6 text-left transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                            isActive
                              ? "border-red-600/70 dark:border-red-500/70 bg-white dark:bg-[#141418]"
                              : "border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-red-500/40"
                          }`}
                        >
                          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                            <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-100">
                              {item.degree}
                            </h3>
                            <span className="font-mono text-xs tabular-nums text-red-600 dark:text-red-400 whitespace-nowrap shrink-0">
                              {item.period}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                            {item.institution}
                          </p>
                          {isActive && item.focus && (
                            <p className="frame-settle mt-4 border-t border-zinc-200 dark:border-zinc-800 pt-3.5 text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                              {item.focus}
                            </p>
                          )}
                        </button>
                      </Reveal>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
