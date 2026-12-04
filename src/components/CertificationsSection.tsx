import { Award } from "lucide-react";
import { portfolioData } from "../data.js";
import { Reveal } from "./Reveal";

export function CertificationsSection() {
  const { certifications } = portfolioData;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-zinc-200 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
              05. {certifications.heading}
            </p>
            <h2
              id="certifications-heading"
              className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance"
            >
              {certifications.lead}
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {certifications.items.map((cert, idx) => (
            <Reveal key={cert.title} delayMs={idx * 45}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 transition-colors duration-200 hover:border-zinc-300 dark:hover:border-zinc-700">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {cert.issuer}
                    </span>
                    <Award
                      className="h-4 w-4 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
                    {cert.title}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
