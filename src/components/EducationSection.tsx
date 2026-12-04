import { portfolioData } from "../data.js";
import { Reveal } from "./Reveal";

export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-zinc-200 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                04. {education.heading}
              </p>
              <h2
                id="education-heading"
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance"
              >
                {education.lead}
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="relative">
                {/* Vertical timeline spine */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-2 left-2 top-2 w-px bg-zinc-200 dark:bg-zinc-800"
                />

                <ol className="relative space-y-8 pl-7 sm:pl-9">
                  {education.items.map((item) => (
                    <li key={item.degree} className="relative">
                      {/* Timeline node */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-7 sm:-left-9 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border bg-zinc-50 dark:bg-zinc-950 ${
                          item.current
                            ? "border-blue-600 dark:border-blue-400"
                            : "border-zinc-300 dark:border-zinc-700"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            item.current
                              ? "bg-blue-600 dark:bg-blue-400"
                              : "bg-zinc-400 dark:bg-zinc-600"
                          }`}
                        />
                      </span>

                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6 transition-colors duration-200 hover:border-zinc-300 dark:hover:border-zinc-700">
                        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                            {item.degree}
                          </h3>
                          <span className="font-mono text-xs tabular-nums text-blue-600 dark:text-blue-400 whitespace-nowrap shrink-0">
                            {item.period}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                          {item.institution}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
