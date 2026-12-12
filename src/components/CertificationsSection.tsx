import { useState } from "react";
import { Award } from "lucide-react";
import { portfolioData } from "../data.js";
import { Reveal } from "./Reveal";

interface CertificationsSectionProps {
  hideBottomBorder?: boolean;
}

export function CertificationsSection({
  hideBottomBorder = false,
}: CertificationsSectionProps) {
  const { certifications } = portfolioData;
  const [issuerFilter, setIssuerFilter] = useState<string>("All");

  const issuers = ["All", ...Array.from(new Set(certifications.items.map((c) => c.issuer)))];
  const filteredCerts =
    issuerFilter === "All"
      ? certifications.items
      : certifications.items.filter((cert) => cert.issuer === issuerFilter);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className={`${
        hideBottomBorder
          ? ""
          : "border-b border-zinc-200 dark:border-zinc-800/80 "
      }py-20 sm:py-24`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
            <div>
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

            <div
              role="group"
              aria-label="Filter certifications by issuer"
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#111114] p-1"
            >
              {issuers.map((issuer) => {
                const isSelected = issuerFilter === issuer;
                return (
                  <button
                    key={issuer}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setIssuerFilter(issuer)}
                    className={`min-h-[32px] rounded-md px-3 py-1 font-mono text-xs uppercase tracking-wider whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                      isSelected
                        ? "bg-red-600 text-white"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                    }`}
                  >
                    {issuer}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {filteredCerts.map((cert, idx) => (
            <Reveal key={cert.title} delayMs={idx * 45}>
              <article className="flex h-full flex-col justify-between rounded-lg border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-red-500/40">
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
