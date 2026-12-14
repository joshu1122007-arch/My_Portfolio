import { useEffect, useState } from "react";

interface ChapterItem {
  id: string;
  code: string;
  label: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: "top", code: "TOP", label: "Overview" },
  { id: "projects", code: "PRJ", label: "Projects" },
  { id: "about", code: "01", label: "About" },
  { id: "skills", code: "02", label: "Skills" },
  { id: "education", code: "03", label: "Education" },
  { id: "certifications", code: "04", label: "Certifications" },
  { id: "experience", code: "05", label: "Experience" },
  { id: "beyond-the-code", code: "06", label: "Cinema" },
  { id: "contact", code: "07", label: "Contact" },
];

export function SectionChapterRail() {
  const [activeId, setActiveId] = useState<string>("top");

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 800;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 140) {
        setActiveId("top");
        return;
      }

      if (scrollY + vh >= docHeight - 60) {
        setActiveId("contact");
        return;
      }

      const anchor = vh * 0.36;
      let current = "top";

      for (const chapter of CHAPTERS) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchor) {
          current = chapter.id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const jumpToChapter = (id: string) => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (id === "top") {
      window.scrollTo({
        top: 0,
        behavior: reduced ? "auto" : "smooth",
      });
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav
      aria-label="Page section chapters"
      className="fixed left-3 2xl:left-6 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-start gap-1"
    >
      <div className="relative flex flex-col gap-1 py-1">
        {/* Hairline vertical spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-[5px] top-2 w-px bg-zinc-200/80 dark:bg-zinc-800/90"
        />

        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpToChapter(chapter.id)}
              aria-label={`Jump to ${chapter.label}`}
              aria-current={isActive ? "true" : undefined}
              className="group relative flex h-6 items-center gap-2 pr-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
            >
              {/* Active/Inactive tick mark */}
              <span
                aria-hidden="true"
                className={`relative z-10 h-px transition-[width,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? "w-5 bg-red-600 dark:bg-red-500"
                    : "w-2.5 bg-zinc-400/70 dark:bg-zinc-600 group-hover:w-4 group-hover:bg-zinc-800 dark:group-hover:bg-zinc-300"
                }`}
              />

              {/* Compact chapter index */}
              <span
                className={`font-mono text-[10px] tracking-wider tabular-nums transition-colors duration-150 ${
                  isActive
                    ? "font-semibold text-red-600 dark:text-red-400"
                    : "text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-200"
                }`}
              >
                {chapter.code}
              </span>

              {/* Hover / Focus flyout label */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-full ml-1.5 whitespace-nowrap rounded border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#111114]/95 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-900 dark:text-zinc-100 shadow-sm backdrop-blur-xs opacity-0 translate-x-1 transition-[opacity,transform] duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
              >
                {chapter.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
