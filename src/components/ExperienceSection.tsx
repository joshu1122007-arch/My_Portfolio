import { portfolioData } from "../data.js";
import { Reveal } from "./Reveal";

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-zinc-200 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                06. {experience.heading}
              </p>
              <h2
                id="experience-heading"
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance"
              >
                {experience.lead}
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              {experience.items.map((item) => (
                <article
                  key={item.role}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 transition-colors duration-200 hover:border-zinc-300 dark:hover:border-zinc-700"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                      {item.role}
                    </h3>
                    <span className="font-mono text-xs text-blue-600 dark:text-blue-400 whitespace-nowrap shrink-0">
                      {item.organization}
                    </span>
                  </div>

                  <p className="mt-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {item.details}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
