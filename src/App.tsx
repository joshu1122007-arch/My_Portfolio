/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { AboutSection } from "./components/AboutSection";
import { CertificationsSection } from "./components/CertificationsSection";
import { ContactSection } from "./components/ContactSection";
import { EducationSection } from "./components/EducationSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { MarqueeRibbon } from "./components/MarqueeRibbon";
import { Navbar } from "./components/Navbar";
import { PageHeader } from "./components/PageHeader";
import { ProjectsSection } from "./components/ProjectsSection";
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
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    const observeTarget = (el: HTMLElement) => {
      if (el.dataset.revealed === "true") return;
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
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
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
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
      } else if (key === "n" && !event.repeat) {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 dark:bg-[#08080a] dark:text-zinc-100 transition-colors duration-200">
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
      />

      <main id="main-content" ref={mainRef} className="flex-1">
        {route === "/" && (
          <>
            <Hero />
            <MarqueeRibbon />
            <ProjectsSection />
            <AboutSection />
            <SkillsSection />
            <EducationSection />
            <CertificationsSection />
            <ExperienceSection />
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
            <ProjectsSection standalone />
          </>
        )}

        {route === "/about" && (
          <>
            <PageHeader
              kicker="01 · Profile"
              title="About Me"
              description="Background, engineering mindset, and collaborative hackathon experience at REVA University, Bengaluru."
            />
            <AboutSection standalone />
            <ExperienceSection hideBottomBorder />
          </>
        )}

        {route === "/skills" && (
          <>
            <PageHeader
              kicker="02 · Capabilities"
              title="Skills & Certifications"
              description="Core programming foundations, data analysis workflows, AI-assisted development, and verified coursework."
            />
            <SkillsSection standalone />
            <CertificationsSection hideBottomBorder />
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
            <CertificationsSection />
            <ExperienceSection hideBottomBorder />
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
      </main>

      <Footer />
    </div>
  );
}
