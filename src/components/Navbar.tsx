import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { portfolioData } from "../data.js";
import { handleRouteClick, type RoutePath } from "../lib/router";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  currentRoute: RoutePath;
  onOpenCommandPalette?: () => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  currentRoute,
  onOpenCommandPalette,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredRoute, setHoveredRoute] = useState<string | null>(null);
  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    visible: false,
  });
  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    let active = true;
    const updateIndicator = () => {
      if (!active) return;
      const target = hoveredRoute ?? currentRoute;
      const el = linkRefs.current[target];
      if (!el || el.offsetWidth === 0) {
        setIndicator((prev) => ({ ...prev, visible: false }));
        return;
      }
      setIndicator({
        left: el.offsetLeft,
        width: el.offsetWidth,
        visible: true,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator, { passive: true });
    document.fonts?.ready?.then(updateIndicator).catch(() => {});

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && navRef.current) {
      resizeObserver = new ResizeObserver(updateIndicator);
      resizeObserver.observe(navRef.current);
    }

    return () => {
      active = false;
      window.removeEventListener("resize", updateIndicator);
      resizeObserver?.disconnect();
    };
  }, [currentRoute, hoveredRoute]);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      const next = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(next);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  const onHomeClick = handleRouteClick("/");

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/90 dark:bg-[#08080a]/90 backdrop-blur-md"
    >
      {/* Scroll reading progress bar (GPU scaleX only) */}
      <div
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-red-600 dark:bg-red-500 transition-transform duration-75 ease-out"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(event) => {
            setMobileOpen(false);
            onHomeClick(event);
          }}
          title="Go to Overview (H)"
          aria-keyshortcuts="h"
          aria-current={currentRoute === "/" ? "page" : undefined}
          className="font-display text-lg sm:text-xl font-bold tracking-wide uppercase text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 rounded-md transition-colors hover:text-red-600 dark:hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          {portfolioData.hero.brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links with sliding crimson bar */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredRoute(null)}
          className="relative hidden md:flex items-center gap-7 text-xs font-medium tracking-wider uppercase text-zinc-600 dark:text-zinc-400"
        >
          <span
            aria-hidden="true"
            style={{
              width: `${indicator.width}px`,
              transform: `translate3d(${indicator.left}px, 0, 0)`,
            }}
            className={`pointer-events-none absolute bottom-0 left-0 h-[1.5px] bg-red-600 dark:bg-red-500 transition-[transform,width,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              indicator.visible ? "opacity-100" : "opacity-0"
            }`}
          />
          {portfolioData.navigation.map((item) => {
            const isContact = item.href === "/contact";
            const isActive = currentRoute === item.href;
            return (
              <a
                key={item.href}
                ref={(el) => {
                  linkRefs.current[item.href] = el;
                }}
                href={item.href}
                onClick={handleRouteClick(item.href)}
                onMouseEnter={() => setHoveredRoute(item.href)}
                onFocus={() => setHoveredRoute(item.href)}
                onBlur={() => setHoveredRoute(null)}
                title={isContact ? "Open Contact Page (C)" : undefined}
                aria-keyshortcuts={isContact ? "c" : undefined}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm ${
                  isActive
                    ? "text-zinc-950 dark:text-zinc-50"
                    : "hover:text-zinc-950 dark:hover:text-zinc-100"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Quick command palette, theme action & mobile drawer */}
        <div className="flex items-center gap-2 shrink-0">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Quick Command Palette (Ctrl+K / Cmd+K)"
              aria-label="Open quick command palette"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] px-3 py-2 font-mono text-xs text-zinc-600 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-red-500/50 hover:text-zinc-950 dark:hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
            >
              <Search className="h-3.5 w-3.5 text-red-600 dark:text-red-500" aria-hidden="true" />
              <span className="hidden sm:inline text-[11px] uppercase tracking-wider">
                ⌘K
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            title={
              theme === "dark"
                ? "Switch to light mode (N)"
                : "Switch to dark mode (N)"
            }
            aria-keyshortcuts="n"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-red-500/50 hover:bg-zinc-100 dark:hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-4 w-4 text-red-400" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-red-600" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex md:hidden min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] text-zinc-700 dark:text-zinc-200 transition-colors duration-150 hover:bg-zinc-100 dark:hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#08080a] px-4 py-3"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <a
                href="/"
                onClick={(event) => {
                  setMobileOpen(false);
                  onHomeClick(event);
                }}
                aria-current={currentRoute === "/" ? "page" : undefined}
                className={`flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                  currentRoute === "/"
                    ? "bg-red-600/10 text-red-600 dark:text-red-400"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-950 dark:hover:text-zinc-100"
                }`}
              >
                Overview
              </a>
            </li>
            {portfolioData.navigation.map((item) => {
              const isActive = currentRoute === item.href;
              const onItemClick = handleRouteClick(item.href);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(event) => {
                      setMobileOpen(false);
                      onItemClick(event);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                      isActive
                        ? "bg-red-600/10 text-red-600 dark:text-red-400"
                        : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-950 dark:hover:text-zinc-100"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
