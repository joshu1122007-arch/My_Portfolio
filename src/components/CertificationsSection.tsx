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
          <div className="border-b border-zinc-200 dark:border-zinc-800 pb-5">
            <p className="font-mono text-xs uppercase tracking-widest text-red-600 dark:text-red-500">
              04. {certifications.heading}
            </p>
            <h2
              id="certifications-heading"
              className="mt-1 font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50 text-balance"
            >
              {certifications.lead}
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {certifications.items.map((cert, idx) => (
            <Reveal key={cert.title} delayMs={idx * 45}>
              <article className="flex h-full flex-col justify-between rounded-lg border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 transition-colors duration-200 hover:border-red-500/40">
                <div>
                  <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-red-600 dark:text-red-400">
                      {cert.issuer}
                    </span>
                    <Award
                      className="h-4 w-4 text-red-600 dark:text-red-500"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-wide leading-snug text-zinc-950 dark:text-zinc-100">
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
