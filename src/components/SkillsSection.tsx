import { useState } from "react";
import { ArrowRight, Award, Cpu, FolderGit2, X } from "lucide-react";
import { portfolioData } from "../data.js";
import { handleSheenPointerMove } from "../lib/motion";
import { handleRouteClick, navigateTo, type RoutePath } from "../lib/router";
import { getSkillMatches } from "../lib/skillMapping";
import { Reveal } from "./Reveal";

interface SkillsSectionProps {
  standalone?: boolean;
  selectedSkill?: string | null;
  onSelectSkill?: (skill: string | null) => void;
}

export function SkillsSection({
  standalone = false,
  selectedSkill: controlledSkill,
  onSelectSkill,
}: SkillsSectionProps) {
  const { skills, projects, certifications } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [internalSkill, setInternalSkill] = useState<string | null>(null);

  const activeSkill =
    controlledSkill !== undefined ? controlledSkill : internalSkill;
  const setActiveSkill = (next: string | null) => {
    if (onSelectSkill) {
      onSelectSkill(next);
    } else {
      setInternalSkill(next);
    }
  };

  const activeGroup = skills.groups[activeIndex] ?? skills.groups[0];
  const matches = getSkillMatches(activeSkill);
  const matchedProjects = matches
    ? projects.items.filter((p) => matches.projectIds.includes(p.id))
    : [];
  const matchedCerts = matches
    ? certifications.items.filter((c) =>
        matches.certificationTitles.includes(c.title)
      )
    : [];

  const jumpToPortfolioSection = (
    sectionId: string,
    fallbackRoute: RoutePath
  ) => {
    const target = document.getElementById(sectionId);
    if (target) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      target.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    } else {
      navigateTo(fallbackRoute);
    }
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-zinc-200 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
            <div>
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

            <div className="flex flex-wrap items-center gap-4">
              {activeSkill && (
                <button
                  type="button"
                  onClick={() => setActiveSkill(null)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-red-500/50 bg-red-600/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-red-600 dark:text-red-400 whitespace-nowrap shrink-0 transition-colors hover:bg-red-600 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <span>Active: {activeSkill}</span>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}

              {!standalone && (
                <a
                  href="/skills"
                  onClick={handleRouteClick("/skills")}
                  className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
                >
                  <span>Open Skills Page</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </Reveal>

        <p className="mt-5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          Select any skill badge below to highlight connected projects,
          certifications, and hackathon experience across the portfolio.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((group, idx) => {
            const groupHasSelectedSkill =
              activeSkill !== null && group.items.includes(activeSkill);
            const isSelected = groupHasSelectedSkill || idx === activeIndex;

            return (
              <Reveal key={group.category} delayMs={idx * 45}>
                <article
                  onClick={() => setActiveIndex(idx)}
                  onPointerMove={handleSheenPointerMove}
                  className={`sheen-card flex h-full flex-col justify-between rounded-lg border p-6 text-left transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 ${
                    isSelected
                      ? "border-red-600/80 dark:border-red-500/80 bg-white dark:bg-[#141418]"
                      : "border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-red-500/40"
                  }`}
                >
                  <div className="w-full">
                    <div className="flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIndex(idx);
                        }}
                        className="text-left font-display text-lg font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-100 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
                      >
                        {group.category}
                      </button>
                      <span className="font-mono text-xs tabular-nums text-red-600 dark:text-red-500">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div
                      role="group"
                      aria-label={`${group.category} interactive skills`}
                      className="mt-4 flex flex-wrap gap-2"
                    >
                      {group.items.map((item) => {
                        const isBadgeActive = activeSkill === item;
                        const itemMatch = getSkillMatches(item);
                        const matchTotal =
                          (itemMatch?.projectIds.length ?? 0) +
                          (itemMatch?.certificationTitles.length ?? 0);

                        return (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={isBadgeActive}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveIndex(idx);
                              setActiveSkill(isBadgeActive ? null : item);
                            }}
                            className={`inline-flex min-h-[34px] items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                              isBadgeActive
                                ? "border-red-600 bg-red-600 text-white shadow-sm"
                                : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#08080a] text-zinc-800 dark:text-zinc-200 hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400"
                            }`}
                          >
                            <span>{item}</span>
                            {matchTotal > 0 && (
                              <span
                                aria-hidden="true"
                                className={`font-mono text-[10px] tabular-nums ${
                                  isBadgeActive
                                    ? "text-white/85"
                                    : "text-zinc-400 dark:text-zinc-500"
                                }`}
                              >
                                {matchTotal}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Skill Context & Cross-Portfolio Highlight Readout */}
        {activeGroup && (
          <Reveal delayMs={140}>
            <div
              role="region"
              aria-live="polite"
              aria-label="Selected skill context and portfolio matches"
              className="frame-settle mt-6 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] px-6 py-5"
            >
              {matches ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-3.5">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-red-600 dark:text-red-500">
                        Cross-Portfolio Highlight · {matches.skill}
                      </p>
                      <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                        Highlighting{" "}
                        <span className="font-mono font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                          {matchedProjects.length}
                        </span>{" "}
                        {matchedProjects.length === 1 ? "project" : "projects"}{" "}
                        and{" "}
                        <span className="font-mono font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                          {matchedCerts.length}
                        </span>{" "}
                        {matchedCerts.length === 1
                          ? "certification"
                          : "certifications"}
                        {matches.experienceRoles.length > 0
                          ? ` + ${matches.experienceRoles.length} hackathon entry`
                          : ""}
                        .
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveSkill(null)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#08080a] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-700 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Clear Highlight</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Related Projects ({matchedProjects.length})
                      </p>
                      {matchedProjects.length > 0 ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {matchedProjects.map((proj) => (
                            <button
                              key={proj.id}
                              type="button"
                              onClick={() =>
                                jumpToPortfolioSection("projects", "/projects")
                              }
                              className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-red-500/40 bg-red-600/10 px-3 py-1.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 transition-colors hover:bg-red-600 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                            >
                              <FolderGit2
                                className="h-3.5 w-3.5 text-red-600 dark:text-red-400"
                                aria-hidden="true"
                              />
                              <span>{proj.title.split(":")[0]}</span>
                              <ArrowRight
                                className="h-3 w-3 opacity-75"
                                aria-hidden="true"
                              />
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                          Applied primarily across verified coursework and
                          certifications.
                        </p>
                      )}
                    </div>

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Related Certifications &amp; Hackathons (
                        {matchedCerts.length + matches.experienceRoles.length})
                      </p>
                      {matchedCerts.length > 0 ||
                      matches.experienceRoles.length > 0 ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {matchedCerts.map((cert) => (
                            <button
                              key={cert.title}
                              type="button"
                              onClick={() =>
                                jumpToPortfolioSection(
                                  "certifications",
                                  "/skills"
                                )
                              }
                              className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-red-500/40 bg-red-600/10 px-3 py-1.5 text-left text-xs font-medium text-zinc-900 dark:text-zinc-100 transition-colors hover:bg-red-600 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                            >
                              <Award
                                className="h-3.5 w-3.5 shrink-0 text-red-600 dark:text-red-400"
                                aria-hidden="true"
                              />
                              <span className="truncate max-w-[260px]">
                                {cert.title}
                              </span>
                            </button>
                          ))}
                          {matches.experienceRoles.map((role) => (
                            <button
                              key={role}
                              type="button"
                              onClick={() =>
                                jumpToPortfolioSection("experience", "/about")
                              }
                              className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#08080a] px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-colors hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                            >
                              <Cpu
                                className="h-3.5 w-3.5 text-red-600 dark:text-red-400"
                                aria-hidden="true"
                              />
                              <span>{role}</span>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                          Demonstrated directly inside shipped full-stack
                          builds.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-red-600 dark:text-red-500">
                      Selected Focus · {activeGroup.category}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {activeGroup.evidence}
                    </p>
                  </div>

                  <a
                    href="/projects"
                    onClick={handleRouteClick("/projects")}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-[#08080a] px-4 py-2 font-mono text-xs uppercase tracking-wider text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    <span>See Applied Builds</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
