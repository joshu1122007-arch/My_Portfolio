/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { AboutSection } from "./components/AboutSection";
import { BeyondTheCodeSection } from "./components/BeyondTheCodeSection";
import { CertificationsSection } from "./components/CertificationsSection";
import { CommandPalette } from "./components/CommandPalette";
import { ContactSection } from "./components/ContactSection";
import { CustomCursor } from "./components/CustomCursor";
import { EducationSection } from "./components/EducationSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { MarqueeRibbon } from "./components/MarqueeRibbon";
import { Navbar } from "./components/Navbar";
import { PageHeader } from "./components/PageHeader";
import { ProjectsSection } from "./components/ProjectsSection";
import { ResumeModal } from "./components/ResumeModal";
import { ScrollToTopRing } from "./components/ScrollToTopRing";
import { SectionChapterRail } from "./components/SectionChapterRail";
import { SkillsSection } from "./components/SkillsSection";
import { navigateTo, type RoutePath, useRoute } from "./lib/router";

type Theme = "dark" | "light";

const ROUTE_TITLES: Record<RoutePath, string> = {
  "/": "Anthony Joshua L — CSE (AI & ML) Portfolio",
  "/projects": "Anthony Joshua L — Projects",
  "/about": "Anthony Joshua L — About",
  "/skills": "Anthony Joshua L — Skills & Certifications",
  "/education": "Anthony Joshua L — Education",
  "/contact": "Anthony Joshua L — Contact",
};

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = window.localStorage.getItem("portfolio-theme");
    return stored === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const route = useRoute();
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  useEffect(() => {
    document.title = ROUTE_TITLES[route] ?? ROUTE_TITLES["/"];
  }, [route]);

  useEffect(() => {
    setPaletteOpen(false);
    setResumeOpen(false);
  }, [route]);

  useEffect(() => {
    const container = mainRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealAllNow = (targets: HTMLElement[]) => {
      for (const el of targets) {
        el.dataset.revealed = "true";
      }
    };

    const initialTargets = Array.from(
      container.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      revealAllNow(initialTargets);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            const target = entry.target as HTMLElement;
            target.dataset.revealed = "true";
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -12px 0px" }
    );

    const observeTarget = (el: HTMLElement) => {
      if (el.dataset.revealed === "true") return;
      if (el.getBoundingClientRect().top <= window.innerHeight) {
        el.dataset.revealed = "true";
      } else {
        observer.observe(el);
      }
    };

    for (const el of initialTargets) {
      observeTarget(el);
    }

    const mutationObserver = new MutationObserver(() => {
      const nextTargets = Array.from(
        container.querySelectorAll<HTMLElement>(
          "[data-reveal]:not([data-revealed='true'])"
        )
      );
      for (const el of nextTargets) {
        observeTarget(el);
      }
    });

    mutationObserver.observe(container, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [route]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setResumeOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.repeat
      ) {
        return;
      }

      if (
        paletteOpen ||
        resumeOpen ||
        document.querySelector('[role="dialog"][aria-modal="true"]') !== null
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }

      const key = event.key.toLowerCase();

      if (key === "h") {
        navigateTo("/");
      } else if (key === "c") {
        navigateTo("/contact");
      } else if (key === "n") {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paletteOpen, resumeOpen]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-zinc-50 text-zinc-900 dark:bg-[#08080a] dark:text-zinc-100 transition-colors duration-200">
      <div
        aria-hidden="true"
        className="ambient-grain pointer-events-none fixed inset-0 z-[1]"
      />
      <CustomCursor />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-red-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-red-400"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        currentRoute={route}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <main id="main-content" ref={mainRef} className="relative z-[2] flex-1">
        <div key={route} className="route-enter">
          {route === "/" && (
            <>
              <Hero onOpenResume={() => setResumeOpen(true)} />
              <MarqueeRibbon />
              <ProjectsSection
                selectedSkill={selectedSkill}
                onClearSkill={() => setSelectedSkill(null)}
              />
              <AboutSection />
              <SkillsSection
                selectedSkill={selectedSkill}
                onSelectSkill={setSelectedSkill}
              />
              <EducationSection />
              <CertificationsSection
                selectedSkill={selectedSkill}
                onClearSkill={() => setSelectedSkill(null)}
              />
              <ExperienceSection selectedSkill={selectedSkill} />
              <BeyondTheCodeSection />
              <ContactSection />
            </>
          )}

          {route === "/projects" && (
            <>
              <PageHeader
                kicker="Selected Work"
                title="Projects"
                description="Featured full-stack builds and hackathon team prototypes across web engineering and AI-assisted systems."
              />
              <ProjectsSection
                standalone
                selectedSkill={selectedSkill}
                onClearSkill={() => setSelectedSkill(null)}
              />
            </>
          )}

          {route === "/about" && (
            <>
              <PageHeader
                kicker="01 · Profile"
                title="About Me"
                description="Engineering background, creative pursuits in filmmaking and visual storytelling, and collaborative experience at REVA University, Bengaluru."
              />
              <AboutSection standalone />
              <BeyondTheCodeSection />
              <ExperienceSection
                hideBottomBorder
                selectedSkill={selectedSkill}
              />
            </>
          )}

          {route === "/skills" && (
            <>
              <PageHeader
                kicker="02 · Capabilities"
                title="Skills & Certifications"
                description="Core programming foundations, data analysis workflows, AI-assisted development, and verified coursework."
              />
              <SkillsSection
                standalone
                selectedSkill={selectedSkill}
                onSelectSkill={setSelectedSkill}
              />
              <CertificationsSection
                hideBottomBorder
                selectedSkill={selectedSkill}
                onClearSkill={() => setSelectedSkill(null)}
              />
            </>
          )}

          {route === "/education" && (
            <>
              <PageHeader
                kicker="03 · Academics"
                title="Education & Credentials"
                description="Academic progression in Computer Science Engineering (AI & ML), verified coursework, and hackathon participation."
              />
              <EducationSection standalone />
              <CertificationsSection
                selectedSkill={selectedSkill}
                onClearSkill={() => setSelectedSkill(null)}
              />
              <ExperienceSection
                hideBottomBorder
                selectedSkill={selectedSkill}
              />
            </>
          )}

          {route === "/contact" && (
            <>
              <PageHeader
                kicker="04 · Connect"
                title="Contact"
                description="Reach out for software engineering or AI/ML internships, project collaborations, and opportunities."
              />
              <ContactSection />
            </>
          )}
        </div>
      </main>

      <Footer />

      {route === "/" && <SectionChapterRail />}
      <ScrollToTopRing />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
