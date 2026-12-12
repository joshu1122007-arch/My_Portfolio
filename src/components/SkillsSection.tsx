import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { portfolioData } from "../data.js";
import { handleRouteClick } from "../lib/router";
import { Reveal } from "./Reveal";

interface SkillsSectionProps {
  standalone?: boolean;
}

export function SkillsSection({ standalone = false }: SkillsSectionProps) {
  const { skills } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeGroup = skills.groups[activeIndex] ?? skills.groups[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-zinc-200 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-red-600 dark:text-red-500">
                02. {skills.heading}
              </p>
              <h2
                id="skills-heading"
                className="mt-1 font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50 text-balance"
              >
                {skills.lead}
              </h2>
            </div>

            {!standalone && (
              <a
                href="/skills"
                onClick={handleRouteClick("/skills")}
                className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
              >
                <span>Open Skills Page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((group, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <Reveal key={group.category} delayMs={idx * 45}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex h-full w-full flex-col justify-between rounded-lg border p-6 text-left transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                    isSelected
                      ? "border-red-600/80 dark:border-red-500/80 bg-white dark:bg-[#141418]"
                      : "border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-red-500/40"
                  }`}
                >
                  <div className="w-full">
                    <div className="flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-100">
                        {group.category}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-red-600 dark:text-red-500">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Skill Context Readout */}
        {activeGroup && (
          <Reveal delayMs={140}>
            <div
              role="region"
              aria-live="polite"
              aria-label="Selected skill area context"
              className="mt-6 flex flex-col justify-between gap-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] px-6 py-5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-widest text-red-600 dark:text-red-500">
                  Selected Focus · {activeGroup.category}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {activeGroup.evidence}
                </p>
              </div>

              <a
                href="/projects"
                onClick={handleRouteClick("/projects")}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-[#08080a] px-4 py-2 font-mono text-xs uppercase tracking-wider text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <span>See Applied Builds</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
