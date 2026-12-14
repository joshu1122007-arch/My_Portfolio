import { useEffect, useState } from "react";
import { Cpu, Download, Expand, Eye, X } from "lucide-react";
import { portfolioData } from "../data.js";
import { handleSheenPointerMove } from "../lib/motion";
import { acquireBodyScrollLock } from "../lib/modal";
import { getSkillMatches } from "../lib/skillMapping";
import { Reveal } from "./Reveal";

interface ExperienceSectionProps {
  hideBottomBorder?: boolean;
  selectedSkill?: string | null;
}

interface ExperienceItem {
  index: string;
  role: string;
  organization: string;
  details: string;
  summary: string;
  certificateUrl?: string;
  certificateAlt?: string;
}

export function ExperienceSection({
  hideBottomBorder = false,
  selectedSkill = null,
}: ExperienceSectionProps) {
  const { experience } = portfolioData;
  const items = experience.items as ExperienceItem[];
  const [previewItem, setPreviewItem] = useState<ExperienceItem | null>(null);
  const [thumbError, setThumbError] = useState(false);
  const skillMatches = getSkillMatches(selectedSkill);

  useEffect(() => {
    if (!previewItem) return;

    const releaseScrollLock = acquireBodyScrollLock();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewItem(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      releaseScrollLock();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [previewItem]);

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
              {items.map((item) => {
                const isSkillMatch = Boolean(
                  skillMatches &&
                    skillMatches.experienceRoles.includes(item.role)
                );
                const isDimmedBySkill = Boolean(skillMatches && !isSkillMatch);

                return (
                <article
                  key={item.role}
                  onPointerMove={handleSheenPointerMove}
                  className={`sheen-card rounded-lg border p-6 sm:p-7 transition-[border-color,opacity] duration-200 ${
                    isSkillMatch
                      ? "border-red-600 dark:border-red-500 bg-white dark:bg-[#141418] ring-1 ring-red-500/40"
                      : isDimmedBySkill
                        ? "border-zinc-200 dark:border-zinc-800/70 bg-white dark:bg-[#111114] opacity-55 hover:opacity-100 hover:border-red-500/40"
                        : "border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-red-500/40"
                  }`}
                >
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-start">
                    <div className="md:col-span-8 flex items-start gap-4">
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

                        {item.certificateUrl && (
                          <div className="mt-5">
                            <button
                              type="button"
                              onClick={() => setPreviewItem(item)}
                              className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#08080a] px-3.5 py-1.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>View Participation Certificate</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {item.certificateUrl && !thumbError && (
                      <div className="md:col-span-4">
                        <button
                          type="button"
                          onClick={() => setPreviewItem(item)}
                          aria-label="Inspect HackVerse 2.0 participation certificate"
                          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                        >
                          <img
                            src={item.certificateUrl}
                            alt={item.certificateAlt ?? item.role}
                            referrerPolicy="no-referrer"
                            onError={() => setThumbError(true)}
                            className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100"
                          />
                          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-[#08080a]/85 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-100 border border-white/15">
                            <Expand
                              className="h-3 w-3 text-red-400"
                              aria-hidden="true"
                            />
                            <span>Certificate</span>
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Fullscreen Certificate Lightbox */}
      {previewItem?.certificateUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewItem.role} Certificate`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setPreviewItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-spring relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-zinc-800 bg-[#111114] text-zinc-100 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 px-5 py-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-red-400">
                  {previewItem.organization} · {previewItem.details}
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-zinc-50">
                  HackVerse 2.0 — Certificate of Participation
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:border-red-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#08080a] p-4 sm:p-6">
              <img
                src={previewItem.certificateUrl}
                alt={previewItem.certificateAlt ?? previewItem.role}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto rounded-lg border border-zinc-800 object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 px-5 py-3.5">
              <span className="font-mono text-[11px] text-zinc-400">
                MIT Bengaluru · MAHE · IBM, Celonis &amp; 1M1B
              </span>
              <a
                href={previewItem.certificateUrl}
                download="Anthony_Joshua_HackVerse_2_0_Certificate.jpg"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-red-600 px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-red-500"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Certificate</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
