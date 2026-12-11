import { Fragment, useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  FolderPlus,
  Github,
  Images,
  X,
} from "lucide-react";
import { portfolioData } from "../data.js";
import { Reveal } from "./Reveal";

interface ScreenshotItem {
  src: string;
  alt: string;
  caption: string;
}

function ProjectPreviewFrame({
  type,
  title,
  screenshots,
  onOpenGallery,
}: {
  type: "blogdex" | "lifeline" | "upcoming";
  title: string;
  screenshots?: ScreenshotItem[];
  onOpenGallery?: (startIndex: number) => void;
}) {
  const [imgError, setImgError] = useState(false);

  if (type === "blogdex" && screenshots && screenshots.length > 0 && !imgError) {
    const primary = screenshots[0];
    return (
      <button
        type="button"
        onClick={() => onOpenGallery?.(0)}
        aria-label={`Open ${title} screenshot gallery (${screenshots.length} images)`}
        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#0d0d10] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
      >
        <img
          src={primary.src}
          alt={primary.alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-[50%_20%] scale-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.1]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080a]/85 via-transparent to-transparent"
        />
        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#08080a]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-100 backdrop-blur-xs transition-colors group-hover:border-red-500/60 group-hover:text-white">
          <Expand className="h-3 w-3 text-red-400" aria-hidden="true" />
          <span>{screenshots.length} Screenshots</span>
        </span>
      </button>
    );
  }

  if (type === "blogdex") {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#0d0d10] p-4 text-zinc-100"
      >
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-xs bg-red-600" />
            <span className="font-display text-sm font-bold tracking-wide uppercase">
              BlogDex
            </span>
          </div>
          <span className="font-mono text-[10px] text-zinc-400">
            For You · Following
          </span>
        </div>
        <div className="mt-4 rounded-md border border-zinc-800 bg-zinc-900/70 p-3 font-mono text-[10px] text-zinc-400">
          Full-Stack Social Blogging Platform
        </div>
      </div>
    );
  }

  if (type === "lifeline") {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#0d0d10] p-4 text-zinc-100"
      >
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-xs bg-red-600" />
            <span className="font-display text-sm font-bold tracking-wide uppercase">
              Lifeline
            </span>
          </div>
          <span className="font-mono text-[10px] text-red-400">
            HackVerse 2.0
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex-1 rounded-md border border-zinc-800 bg-zinc-900/80 p-2.5">
            <p className="font-mono text-[9px] uppercase text-zinc-400">
              Facility A
            </p>
            <div className="mt-2 h-1.5 w-full rounded-xs bg-zinc-700" />
            <div className="mt-1.5 h-1.5 w-2/3 rounded-xs bg-zinc-800" />
          </div>

          <div className="flex flex-col items-center gap-1 px-1">
            <span className="h-px w-8 bg-red-600" />
            <span className="font-mono text-[8px] uppercase text-red-400">
              Sync
            </span>
          </div>

          <div className="flex-1 rounded-md border border-red-600/50 bg-red-950/20 p-2.5">
            <p className="font-mono text-[9px] uppercase text-red-300">
              Facility B
            </p>
            <div className="mt-2 h-1.5 w-full rounded-xs bg-red-500/50" />
            <div className="mt-1.5 h-1.5 w-3/4 rounded-xs bg-zinc-700" />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/60 px-2.5 py-1.5 font-mono text-[9px] text-zinc-400">
          <span>Authorized Clinical Access</span>
          <span className="text-red-400">Team C-JAM</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={title}
      className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed border-zinc-300 dark:border-zinc-800 bg-zinc-100/70 dark:bg-[#0c0c0f] p-4 text-center"
    >
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#111114] text-red-600 dark:text-red-500">
        <FolderPlus className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        Next Build In Progress
      </p>
    </div>
  );
}

export function ProjectsSection() {
  const { projects } = portfolioData;
  const [placeholderNotice, setPlaceholderNotice] = useState<{
    id: string;
    message: string;
  } | null>(null);
  const [gallery, setGallery] = useState<{
    title: string;
    items: ScreenshotItem[];
    index: number;
  } | null>(null);

  useEffect(() => {
    if (!gallery) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setGallery(null);
      } else if (event.key === "ArrowRight") {
        setGallery((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.items.length }
            : null
        );
      } else if (event.key === "ArrowLeft") {
        setGallery((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gallery]);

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
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-red-600 dark:text-red-500">
                {projects.lead}
              </p>
              <h2
                id="projects-heading"
                className="mt-1 font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50"
              >
                {projects.heading}
              </h2>
            </div>

            <a
              href={projects.githubAllUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-300 transition-colors hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
            >
              <span>{projects.githubAllLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* 3-Column Editorial Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {projects.items.map((project, idx) => {
            const singleGithubUrl = project.githubUrl?.trim() ?? "";
            const repoLinks =
              Array.isArray(project.githubRepos) && project.githubRepos.length > 0
                ? project.githubRepos
                    .filter((repo) => Boolean(repo?.url?.trim()))
                    .map((repo) => ({
                      label: repo.label || "GitHub",
                      url: repo.url.trim(),
                    }))
                : singleGithubUrl
                  ? [{ label: "GitHub", url: singleGithubUrl }]
                  : [];
            const demoUrl = project.demoUrl?.trim() ?? "";
            const hasGithub = repoLinks.length > 0;
            const hasDemo = Boolean(demoUrl);
            const highlights = Array.isArray(project.highlights)
              ? project.highlights
              : [];
            const tags = Array.isArray(project.tags) ? project.tags : [];
            const screenshots = Array.isArray(project.screenshots)
              ? project.screenshots
              : [];

            return (
              <Reveal key={project.id} delayMs={idx * 50} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-5 sm:p-6 transition-colors duration-200 hover:border-red-500/40">
                  <div>
                    <ProjectPreviewFrame
                      type={
                        project.previewType === "blogdex"
                          ? "blogdex"
                          : "lifeline"
                      }
                      title={project.title}
                      screenshots={screenshots}
                      onOpenGallery={(startIndex) =>
                        setGallery({
                          title: project.title,
                          items: screenshots,
                          index: startIndex,
                        })
                      }
                    />

                    {/* Index + Title Header */}
                    <div className="mt-5 flex items-start gap-3.5 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                      <span className="font-display text-3xl font-bold leading-none tabular-nums text-red-600 dark:text-red-500">
                        {project.index}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-bold uppercase tracking-wide leading-tight text-zinc-950 dark:text-zinc-50 text-balance">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {project.summary}
                    </p>

                    {highlights.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-zinc-200/80 dark:border-zinc-800/80 pt-4">
                        {highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-red-600 dark:bg-red-500"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 border-t border-zinc-200 dark:border-zinc-800 pt-5">
                    {tags.length > 0 && (
                      <div
                        aria-label="Project technologies and topics"
                        className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400"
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

                    {(hasGithub || hasDemo || screenshots.length > 0) && (
                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        {repoLinks.map((repo) => (
                          <a
                            key={repo.label}
                            href={repo.url}
                            onClick={(e) =>
                              handleLinkClick(
                                e,
                                project.id,
                                repo.url,
                                repo.label
                              )
                            }
                            target={repo.url === "#" ? undefined : "_blank"}
                            rel={
                              repo.url === "#"
                                ? undefined
                                : "noopener noreferrer"
                            }
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#08080a] px-3.5 py-2 text-xs font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-red-500/50 hover:bg-zinc-100 dark:hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{repo.label}</span>
                          </a>
                        ))}

                        {hasDemo && (
                          <a
                            href={demoUrl}
                            onClick={(e) =>
                              handleLinkClick(
                                e,
                                project.id,
                                demoUrl,
                                "Live Demo"
                              )
                            }
                            target={demoUrl === "#" ? undefined : "_blank"}
                            rel={
                              demoUrl === "#"
                                ? undefined
                                : "noopener noreferrer"
                            }
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-red-600 px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}

                        {screenshots.length > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              setGallery({
                                title: project.title,
                                items: screenshots,
                                index: 0,
                              })
                            }
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-red-500/50 hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
                          >
                            <Images className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Screenshots</span>
                          </button>
                        )}
                      </div>
                    )}

                    {placeholderNotice?.id === project.id && (
                      <p
                        role="status"
                        aria-live="polite"
                        className="mt-3 font-mono text-xs text-red-600 dark:text-red-400"
                      >
                        {placeholderNotice.message}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* Slot 03: Visually distinct "More projects coming soon" card */}
          <Reveal delayMs={100} className="h-full">
            <aside className="flex h-full flex-col justify-between rounded-xl border border-dashed border-zinc-300 dark:border-zinc-800 bg-zinc-100/50 dark:bg-[#0d0d10] p-5 sm:p-6">
              <div>
                <ProjectPreviewFrame
                  type="upcoming"
                  title={projects.comingSoon.title}
                />

                <div className="mt-5 flex items-start gap-3.5 border-b border-dashed border-zinc-300 dark:border-zinc-800 pb-4">
                  <span className="font-display text-3xl font-bold leading-none tabular-nums text-red-600 dark:text-red-500">
                    {projects.comingSoon.index}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-wide leading-tight text-zinc-950 dark:text-zinc-100">
                      {projects.comingSoon.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {projects.comingSoon.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {projects.comingSoon.description}
                </p>
              </div>

              <p className="mt-6 border-t border-dashed border-zinc-300 dark:border-zinc-800 pt-4 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {projects.comingSoon.note}
              </p>
            </aside>
          </Reveal>
        </div>
      </div>

      {/* High-resolution Screenshot Gallery Lightbox */}
      {gallery && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${gallery.title} screenshots`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setGallery(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-zinc-800 bg-[#0d0d10] text-zinc-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-zinc-800 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-bold uppercase tracking-wide">
                  {gallery.title}
                </p>
                <p className="truncate font-mono text-xs text-zinc-400">
                  {gallery.index + 1} / {gallery.items.length} ·{" "}
                  {gallery.items[gallery.index].caption}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setGallery(null)}
                aria-label="Close screenshot viewer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:border-red-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#08080a] p-3 sm:p-5">
              <img
                src={gallery.items[gallery.index].src}
                alt={gallery.items[gallery.index].alt}
                referrerPolicy="no-referrer"
                className="max-h-[64vh] w-auto rounded-lg border border-zinc-800 object-contain"
              />

              {gallery.items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setGallery((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.items.length) %
                                prev.items.length,
                            }
                          : null
                      )
                    }
                    aria-label="Previous screenshot"
                    className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-zinc-100 transition-colors hover:border-red-500 hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setGallery((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.items.length,
                            }
                          : null
                      )
                    }
                    aria-label="Next screenshot"
                    className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-zinc-100 transition-colors hover:border-red-500 hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail strip */}
            {gallery.items.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto border-t border-zinc-800 px-5 py-3">
                {gallery.items.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() =>
                      setGallery((prev) =>
                        prev ? { ...prev, index: idx } : null
                      )
                    }
                    aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                    className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-md border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                      gallery.index === idx
                        ? "border-red-500 ring-1 ring-red-500"
                        : "border-zinc-800 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={shot.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
