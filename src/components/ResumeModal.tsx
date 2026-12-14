import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, ExternalLink, FileText, X } from "lucide-react";
import { portfolioData } from "../data.js";
import { acquireBodyScrollLock } from "../lib/modal";
import { copyTextToClipboard } from "../lib/referralIntro";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const releaseScrollLock = acquireBodyScrollLock();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      releaseScrollLock();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const { hero, about, skills, projects, education, certifications, contact } =
    portfolioData;

  const buildPlainText = () => {
    const lines = [
      hero.name.toUpperCase(),
      hero.roleLine,
      `Email: ${contact.email} | Phone: ${contact.phone}`,
      `LinkedIn: ${contact.linkedin} | GitHub: ${contact.github}`,
      "",
      "SUMMARY",
      hero.intro,
      "",
      "EDUCATION",
      ...education.items.map(
        (ed) => `- ${ed.degree} — ${ed.institution} (${ed.period})`
      ),
      "",
      "PROJECTS",
      ...projects.items.flatMap((p) => [
        `* ${p.title} (${p.context})`,
        `  ${p.summary}`,
        ...(p.highlights ?? []).map((h) => `  - ${h}`),
      ]),
      "",
      "SKILLS",
      ...skills.groups.map((g) => `- ${g.category}: ${g.items.join(", ")}`),
      "- Creative Exploration: Cinematography, photography, film direction, composition, camera angles, foreground/middle-ground/background layering, camera operation and motion, visual storytelling, post-production and film direction",
      "",
      "CERTIFICATIONS",
      ...certifications.items.map(
        (c) => `- ${c.title} (${c.issuer}${c.date ? `, ${c.date}` : ""})`
      ),
    ];
    return lines.join("\n");
  };

  const handleCopyText = async () => {
    const ok = await copyTextToClipboard(buildPlainText());
    if (ok) {
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-spring relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] text-zinc-900 dark:text-zinc-100 shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText
              className="h-4 w-4 shrink-0 text-red-600 dark:text-red-500"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-widest text-red-600 dark:text-red-500">
                Curriculum Vitae
              </p>
              <h2
                id="resume-modal-title"
                className="truncate font-display text-xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50"
              >
                {hero.name} — Resume
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#08080a] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-800 dark:text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-red-600 dark:text-red-400"
                    aria-hidden="true"
                  />
                  <span>Copied Text</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Text</span>
                </>
              )}
            </button>

            <a
              href={hero.resumeCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#08080a] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-800 dark:text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open PDF</span>
            </a>

            <a
              href={hero.resumeCta.href}
              download="Anthony_Joshua_L_Resume.pdf"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-red-600 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white whitespace-nowrap shrink-0 transition-colors hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#08080a] text-zinc-700 dark:text-zinc-200 transition-colors hover:border-red-500 hover:text-red-600 dark:hover:text-red-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Structured Resume Sheet */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="border-b border-zinc-200 dark:border-zinc-800 pb-5">
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50">
              {hero.name}
            </h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-red-600 dark:text-red-500">
              {hero.roleLine} · Bengaluru, India
            </p>
            <p className="mt-2 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 break-words">
              {contact.email} · {contact.phone} · GitHub:{" "}
              {contact.github.replace(/^https?:\/\//, "")}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {about.bio}
            </p>
          </div>

          {/* Education */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-red-600 dark:text-red-500">
              Education
            </p>
            <div className="mt-2.5 space-y-2.5">
              {education.items.map((item) => (
                <div
                  key={item.degree}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800/70 pb-2 last:border-b-0"
                >
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {item.degree}
                    </p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      {item.institution}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-red-600 dark:text-red-500">
              Featured Projects
            </p>
            <div className="mt-3 space-y-4">
              {projects.items.map((project) => (
                <div
                  key={project.id}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#0c0c0f] p-4"
                >
                  <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    {project.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {project.context}
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {(project.highlights ?? []).map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-red-600 dark:bg-red-500"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Certifications */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-red-600 dark:text-red-500">
                Technical Skills
              </p>
              <dl className="mt-2.5 space-y-2">
                {skills.groups.map((group) => (
                  <div key={group.category}>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {group.category}
                    </dt>
                    <dd className="text-xs text-zinc-800 dark:text-zinc-200">
                      {group.items.join(" · ")}
                    </dd>
                  </div>
                ))}
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Creative Exploration
                  </dt>
                  <dd className="text-xs text-zinc-800 dark:text-zinc-200">
                    Cinematography · Photography · Visual Storytelling · Film Direction
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-red-600 dark:text-red-500">
                Certifications
              </p>
              <ul className="mt-2.5 space-y-2">
                {certifications.items.map((cert) => (
                  <li key={cert.title} className="text-xs">
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      {cert.title}
                    </p>
                    <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
