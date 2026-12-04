import { Fragment, useState } from "react";
import { ArrowUpRight, FolderPlus, Github } from "lucide-react";
import { portfolioData } from "../data.js";
import { Reveal } from "./Reveal";

export function ProjectsSection() {
  const { projects } = portfolioData;
  const [placeholderNotice, setPlaceholderNotice] = useState<{
    id: string;
    message: string;
  } | null>(null);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    projectId: string,
    url: string,
    label: string
  ) => {
    if (url.trim() === "#") {
      event.preventDefault();
      setPlaceholderNotice({
        id: projectId,
        message: `${label} link will be updated soon.`,
      });
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-zinc-200 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
              03. {projects.heading}
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance"
            >
              {projects.lead}
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {projects.items.map((project) => {
            const githubUrl = project.githubUrl?.trim() ?? "";
            const demoUrl = project.demoUrl?.trim() ?? "";
            const hasGithub = Boolean(githubUrl);
            const hasDemo = Boolean(demoUrl);
            const highlights = Array.isArray(project.highlights)
              ? project.highlights
              : [];
            const tags = Array.isArray(project.tags) ? project.tags : [];

            return (
              <Reveal key={project.id} className="lg:col-span-8">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-6 sm:p-8 transition-colors duration-200 hover:border-zinc-300 dark:hover:border-zinc-700">
                  <div>
                    <p className="font-mono text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {project.context}
                    </p>

                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {project.summary}
                    </p>

                    {highlights.length > 0 && (
                      <ul className="mt-6 space-y-2.5 border-t border-zinc-200 dark:border-zinc-800 pt-5">
                        {highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-8 border-t border-zinc-200 dark:border-zinc-800 pt-6">
                    {tags.length > 0 && (
                      <div
                        aria-label="Project technologies and topics"
                        className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-zinc-600 dark:text-zinc-400"
                      >
                        {tags.map((tag, index) => (
                          <Fragment key={tag}>
                            {index > 0 && (
                              <span
                                aria-hidden="true"
                                className="text-zinc-400 dark:text-zinc-600"
                              >
                                ·
                              </span>
                            )}
                            <span>{tag}</span>
                          </Fragment>
                        ))}
                      </div>
                    )}

                    {(hasGithub || hasDemo) && (
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        {hasGithub && (
                          <a
                            href={githubUrl}
                            onClick={(e) =>
                              handleLinkClick(e, project.id, githubUrl, "GitHub")
                            }
                            target={githubUrl === "#" ? undefined : "_blank"}
                            rel={
                              githubUrl === "#"
                                ? undefined
                                : "noopener noreferrer"
                            }
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-400 dark:hover:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}

                        {hasDemo && (
                          <a
                            href={demoUrl}
                            onClick={(e) =>
                              handleLinkClick(e, project.id, demoUrl, "Live Demo")
                            }
                            target={demoUrl === "#" ? undefined : "_blank"}
                            rel={
                              demoUrl === "#"
                                ? undefined
                                : "noopener noreferrer"
                            }
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}

                    {placeholderNotice?.id === project.id && (
                      <p
                        role="status"
                        aria-live="polite"
                        className="mt-3 font-mono text-xs text-blue-600 dark:text-blue-400"
                      >
                        {placeholderNotice.message}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* Visually distinct "More projects coming soon" card */}
          <Reveal delayMs={80} className="lg:col-span-4">
            <aside className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-100/60 dark:bg-zinc-900/30 p-6 sm:p-8">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-blue-600 dark:text-blue-400">
                  <FolderPlus className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {projects.comingSoon.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {projects.comingSoon.description}
                </p>
              </div>

              <p className="mt-8 border-t border-dashed border-zinc-300 dark:border-zinc-700 pt-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {projects.comingSoon.note}
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
