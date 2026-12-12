import { Cpu } from "lucide-react";
import { portfolioData } from "../data.js";
import { Reveal } from "./Reveal";

interface ExperienceSectionProps {
  hideBottomBorder?: boolean;
}

export function ExperienceSection({
  hideBottomBorder = false,
}: ExperienceSectionProps) {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className={`${
        hideBottomBorder
          ? ""
          : "border-b border-zinc-200 dark:border-zinc-800/80 "
      }py-20 sm:py-24`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-widest text-red-600 dark:text-red-500">
                05. {experience.heading}
              </p>
              <h2
                id="experience-heading"
                className="mt-1 font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50 text-balance"
              >
                {experience.lead}
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              {experience.items.map((item) => (
                <article
                  key={item.role}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 sm:p-7 transition-colors duration-200 hover:border-red-500/40"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="font-display text-xl font-bold tabular-nums text-red-600 dark:text-red-500">
                        {item.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-red-600/50 bg-red-600/10 text-red-600 dark:text-red-400"
                      >
                        <Cpu className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <h3 className="font-display text-xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-100">
                          {item.role}
                        </h3>
                        <span className="font-mono text-xs uppercase tracking-wider text-red-600 dark:text-red-400 whitespace-nowrap shrink-0">
                          {item.organization}
                        </span>
                      </div>

                      <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {item.details}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
