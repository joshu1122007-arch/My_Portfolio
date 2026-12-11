import { portfolioData } from "../data.js";
import { Reveal } from "./Reveal";

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-zinc-200 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="border-b border-zinc-200 dark:border-zinc-800 pb-5">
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
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((group, idx) => (
            <Reveal key={group.category} delayMs={idx * 40}>
              <article className="flex h-full flex-col justify-between rounded-lg border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 transition-colors duration-200 hover:border-red-500/40">
                <div>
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
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
