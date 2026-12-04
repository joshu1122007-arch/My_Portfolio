import { portfolioData } from "../data.js";
import { Reveal } from "./Reveal";

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-zinc-200 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                01. {about.heading}
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance"
              >
                {about.lead}
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                {about.bio}
              </p>

              <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-8 sm:grid-cols-3">
                {about.quickFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium leading-snug text-zinc-900 dark:text-zinc-100">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
