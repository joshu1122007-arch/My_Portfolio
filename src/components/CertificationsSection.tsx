import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Download,
  ExternalLink,
  Eye,
  X,
} from "lucide-react";
import { portfolioData } from "../data.js";
import { handleSheenPointerMove } from "../lib/motion";
import { acquireBodyScrollLock } from "../lib/modal";
import { getSkillMatches } from "../lib/skillMapping";
import { Reveal } from "./Reveal";

interface CertificationsSectionProps {
  hideBottomBorder?: boolean;
  selectedSkill?: string | null;
  onClearSkill?: () => void;
}

interface CertItem {
  title: string;
  issuer: string;
  date?: string;
  meta?: string;
  certificateId?: string;
  verifyUrl?: string;
  previewImageUrl?: string;
  fileUrl?: string;
  fileType?: "pdf" | "image";
}

export function CertificationsSection({
  hideBottomBorder = false,
  selectedSkill = null,
  onClearSkill,
}: CertificationsSectionProps) {
  const { certifications } = portfolioData;
  const items = certifications.items as CertItem[];
  const [issuerFilter, setIssuerFilter] = useState<string>("All");
  const [activeCert, setActiveCert] = useState<CertItem | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (selectedSkill) {
      setIssuerFilter("All");
    }
  }, [selectedSkill]);

  const skillMatches = getSkillMatches(selectedSkill);

  const issuers = ["All", ...Array.from(new Set(items.map((c) => c.issuer)))];
  const filteredCerts =
    issuerFilter === "All"
      ? items
      : items.filter((cert) => cert.issuer === issuerFilter);

  useEffect(() => {
    if (!activeCert) return;
    setImgError(false);

    const releaseScrollLock = acquireBodyScrollLock();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCert(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      releaseScrollLock();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCert]);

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
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#111114] p-1"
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

        {skillMatches && (
          <div
            role="status"
            aria-live="polite"
            className="frame-settle mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/40 bg-red-600/10 px-4 py-2.5"
          >
            <p className="font-mono text-xs text-zinc-800 dark:text-zinc-200">
              Highlighting credentials connected to{" "}
              <span className="font-semibold text-red-600 dark:text-red-400">
                {skillMatches.skill}
              </span>{" "}
              ({skillMatches.certificationTitles.length}{" "}
              {skillMatches.certificationTitles.length === 1
                ? "match"
                : "matches"}
              )
            </p>
            {onClearSkill && (
              <button
                type="button"
                onClick={onClearSkill}
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-red-600 dark:text-red-400 hover:underline cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Filter</span>
              </button>
            )}
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredCerts.map((cert, idx) => {
            const isSkillMatch = Boolean(
              skillMatches &&
                skillMatches.certificationTitles.includes(cert.title)
            );
            const isDimmedBySkill = Boolean(skillMatches && !isSkillMatch);

            return (
              <Reveal key={cert.title} delayMs={idx * 45}>
                <article
                  onPointerMove={handleSheenPointerMove}
                  className={`sheen-card flex h-full flex-col justify-between rounded-lg border p-6 transition-[transform,border-color,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 ${
                    isSkillMatch
                      ? "border-red-600 dark:border-red-500 bg-white dark:bg-[#141418] ring-1 ring-red-500/40"
                      : isDimmedBySkill
                        ? "border-zinc-200 dark:border-zinc-800/70 bg-white dark:bg-[#111114] opacity-45 hover:opacity-100 hover:border-red-500/40"
                        : "border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-red-500/40"
                  }`}
                >
                  <div>
                    {isSkillMatch && skillMatches && (
                      <p className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-red-600 dark:text-red-400">
                        Skill Match · {skillMatches.skill}
                      </p>
                    )}
                    <div className="flex items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-red-600 dark:text-red-400">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ""}
                    </span>
                    <Award
                      className="h-4 w-4 shrink-0 text-red-600 dark:text-red-500"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide leading-snug text-zinc-950 dark:text-zinc-100">
                    {cert.title}
                  </h3>
                  {cert.meta && (
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {cert.meta}
                    </p>
                  )}
                  {cert.certificateId && (
                    <p className="mt-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400 break-all">
                      Credential ID: {cert.certificateId}
                    </p>
                  )}
                </div>

                {(cert.fileUrl || cert.verifyUrl) && (
                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-zinc-200 dark:border-zinc-800 pt-4">
                    {cert.fileUrl && (
                      <button
                        type="button"
                        onClick={() => setActiveCert(cert)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-red-600 px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>
                    )}

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#08080a] px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/50 hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
            );
          })}
        </div>
      </div>

      {/* Interactive Certificate Preview Modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveCert(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-spring relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-zinc-800 bg-[#111114] text-zinc-100 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 px-5 py-4">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-red-400">
                  {activeCert.issuer}
                  {activeCert.date ? ` · ${activeCert.date}` : ""}
                </p>
                <h3
                  id="certificate-modal-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-zinc-50"
                >
                  {activeCert.title}
                </h3>
                {activeCert.meta && (
                  <p className="mt-1 text-xs text-zinc-400">{activeCert.meta}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate viewer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:border-red-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#08080a] p-4 sm:p-6">
              {(activeCert.previewImageUrl || activeCert.fileUrl) && (
                <div className="flex items-center justify-center">
                  {!imgError ? (
                    <img
                      src={activeCert.previewImageUrl ?? activeCert.fileUrl}
                      alt={activeCert.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="max-h-[66vh] w-auto rounded-lg border border-zinc-800 object-contain"
                    />
                  ) : (
                    <div className="flex h-64 w-full flex-col items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 p-6 text-center">
                      <Award
                        className="h-8 w-8 text-red-500"
                        aria-hidden="true"
                      />
                      <p className="mt-3 text-sm font-medium text-zinc-200">
                        {activeCert.title}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 px-5 py-3.5">
              {activeCert.certificateId ? (
                <span className="font-mono text-[11px] text-zinc-400">
                  ID: {activeCert.certificateId}
                </span>
              ) : (
                <span className="font-mono text-[11px] text-zinc-400">
                  Issued to Anthony Joshua L
                </span>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-red-500"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {activeCert.fileUrl && (
                  <a
                    href={activeCert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-red-500"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open File</span>
                  </a>
                )}

                {activeCert.fileUrl && (
                  <a
                    href={activeCert.fileUrl}
                    download={`Anthony_Joshua_${activeCert.issuer.replace(/[^a-z0-9]+/gi, "_")}_Certificate.${activeCert.fileType === "pdf" ? "pdf" : "jpg"}`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-red-600 px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-red-500"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
