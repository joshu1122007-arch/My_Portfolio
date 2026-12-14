import { Fragment, type PointerEvent, useEffect, useRef, useState } from "react";
import {
  Aperture,
  ArrowLeft,
  ArrowRight,
  Camera,
  Clapperboard,
  Compass,
  Grid3x3,
  Maximize2,
  Palette,
} from "lucide-react";
import { portfolioData } from "../data.js";
import { Reveal } from "./Reveal";

const FACET_ICONS = [Aperture, Compass, Camera, Clapperboard];

type GridOverlayMode = "thirds" | "golden" | "center" | "clean";
type AspectRatioMode = "16:9" | "2.39:1" | "4:3";
type ShutterAngleMode = "180" | "360";
type ColorGradeMode = "natural" | "teal-orange" | "noir" | "kodachrome";

const GRID_OPTIONS: { id: GridOverlayMode; label: string }[] = [
  { id: "thirds", label: "Thirds" },
  { id: "golden", label: "Golden" },
  { id: "center", label: "Center" },
  { id: "clean", label: "Clean" },
];

const ASPECT_OPTIONS: {
  id: AspectRatioMode;
  label: string;
  hint: string;
}[] = [
  { id: "16:9", label: "16:9", hint: "Widescreen HD" },
  { id: "2.39:1", label: "2.39:1", hint: "Anamorphic Scope" },
  { id: "4:3", label: "4:3", hint: "Classic Academy" },
];

const SHUTTER_OPTIONS: {
  id: ShutterAngleMode;
  label: string;
  hint: string;
}[] = [
  { id: "180", label: "180°", hint: "1/48s Natural Cadence" },
  { id: "360", label: "360°", hint: "1/24s Motion Drag" },
];

const GRADE_OPTIONS: {
  id: ColorGradeMode;
  label: string;
  hint: string;
  swatch: string;
  canvasFilter: string;
  washStyle: string;
  glowColor: string;
}[] = [
  {
    id: "natural",
    label: "Natural",
    hint: "Rec.709 Neutral",
    swatch: "bg-red-600",
    canvasFilter: "",
    washStyle: "none",
    glowColor: "rgba(220, 38, 38, 0.14)",
  },
  {
    id: "teal-orange",
    label: "Teal & Orange",
    hint: "Split-Tone Grade",
    swatch: "bg-teal-500",
    canvasFilter: "contrast-[1.06] saturate-[1.16]",
    washStyle:
      "linear-gradient(135deg, rgba(13, 148, 136, 0.22) 0%, transparent 52%, rgba(245, 158, 11, 0.20) 100%)",
    glowColor: "rgba(245, 158, 11, 0.18)",
  },
  {
    id: "noir",
    label: "Noir",
    hint: "Silver Monochrome",
    swatch: "bg-zinc-400",
    canvasFilter: "grayscale contrast-[1.24] brightness-[0.98]",
    washStyle:
      "radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.06), rgba(0, 0, 0, 0.28))",
    glowColor: "rgba(244, 244, 245, 0.16)",
  },
  {
    id: "kodachrome",
    label: "Kodachrome",
    hint: "35mm Film Reversal",
    swatch: "bg-amber-500",
    canvasFilter: "sepia-[0.26] saturate-[1.22] contrast-[1.08]",
    washStyle:
      "linear-gradient(160deg, rgba(217, 119, 6, 0.18) 0%, rgba(180, 83, 9, 0.08) 55%, rgba(120, 53, 15, 0.16) 100%)",
    glowColor: "rgba(217, 119, 6, 0.20)",
  },
];

export function BeyondTheCodeSection() {
  const { beyondTheCode } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [gridMode, setGridMode] = useState<GridOverlayMode>("thirds");
  const [aspectMode, setAspectMode] = useState<AspectRatioMode>("16:9");
  const [shutterMode, setShutterMode] = useState<ShutterAngleMode>("180");
  const [gradeMode, setGradeMode] = useState<ColorGradeMode>("natural");
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [pointer, setPointer] = useState({ x: 50, y: 50, tiltX: 0, tiltY: 0 });
  const [scrollParallax, setScrollParallax] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const explorations = beyondTheCode.explorations;
  const activeItem = explorations[activeIndex] ?? explorations[0];
  const storyboard = beyondTheCode.storyboard;
  const shots = storyboard.shots;
  const activeShot = shots[activeShotIndex] ?? shots[0];
  const activeAspectInfo =
    ASPECT_OPTIONS.find((opt) => opt.id === aspectMode) ?? ASPECT_OPTIONS[0];
  const activeShutterInfo =
    SHUTTER_OPTIONS.find((opt) => opt.id === shutterMode) ?? SHUTTER_OPTIONS[0];
  const activeGradeInfo =
    GRADE_OPTIONS.find((opt) => opt.id === gradeMode) ?? GRADE_OPTIONS[0];
  const isDragShutter = shutterMode === "360";

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const centerDelta = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const clamped = Math.max(-1, Math.min(1, centerDelta));
      setScrollParallax(clamped);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleStagePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setPointer({
      x: px * 100,
      y: py * 100,
      tiltX: (px - 0.5) * 14,
      tiltY: (py - 0.5) * 10,
    });
  };

  const resetStagePointer = () => {
    setPointer({ x: 50, y: 50, tiltX: 0, tiltY: 0 });
  };

  const handleCycleNext = () => {
    setActiveIndex((prev) => (prev + 1) % explorations.length);
  };

  const isScope = aspectMode === "2.39:1";
  const isAcademy = aspectMode === "4:3";

  return (
    <section
      id="beyond-the-code"
      aria-labelledby="beyond-the-code-heading"
      className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      {/* Subtle scroll-driven ambient depth glow */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(0, ${scrollParallax * -28}px, 0)`,
        }}
        className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-red-600/10 dark:bg-red-600/14 blur-3xl will-change-transform"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-red-600 dark:text-red-500">
                06. {beyondTheCode.kicker}
              </p>
              <h2
                id="beyond-the-code-heading"
                className="mt-1 font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50 text-balance"
              >
                {beyondTheCode.headline}{" "}
                <span className="text-red-600 dark:text-red-500">
                  {beyondTheCode.subheadline}
                </span>
              </h2>
            </div>

            <p className="max-w-md font-sans text-sm italic leading-relaxed text-zinc-600 dark:text-zinc-400 md:text-right">
              {beyondTheCode.tagline}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Left Card: Interactive Optical Viewfinder + Controls + Narrative */}
          <Reveal variant="left" className="lg:col-span-7 flex">
            <article className="flex w-full flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-7 sm:p-9 transition-colors duration-200 hover:border-red-500/40">
              <div>
                {/* Viewfinder Header Bar (kept clear of aspect-ratio matte bars) */}
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="truncate font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                      {activeItem.index} · {activeItem.title}
                    </span>
                    <span
                      key={activeItem.lensSpec}
                      className="frame-settle inline-flex items-center gap-1 rounded border border-red-500/40 bg-red-600/8 dark:bg-red-500/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-red-600 dark:text-red-400 tabular-nums whitespace-nowrap shrink-0"
                    >
                      <Aperture className="h-2.5 w-2.5" aria-hidden="true" />
                      <span>{activeItem.lensSpec}</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCycleNext}
                    className="inline-flex min-h-[28px] items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#16161b] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-700 dark:text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
                  >
                    <span>Next Frame</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>

                {/* Optical Framing Viewfinder Canvas */}
                <div
                  ref={stageRef}
                  data-viewfinder="true"
                  onPointerMove={handleStagePointerMove}
                  onPointerLeave={resetStagePointer}
                  onPointerCancel={resetStagePointer}
                  className={`group relative h-52 sm:h-56 w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#09090c] p-4 sm:p-5 select-none transition-[filter] duration-300 ${activeGradeInfo.canvasFilter}`}
                >
                  {/* Color Grade Emulsion Wash */}
                  {activeGradeInfo.washStyle !== "none" && (
                    <div
                      aria-hidden="true"
                      style={{ background: activeGradeInfo.washStyle }}
                      className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
                    />
                  )}

                  {/* Interactive pointer radial glow */}
                  <div
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(240px circle at ${pointer.x}% ${pointer.y}%, ${activeGradeInfo.glowColor}, transparent 70%)`,
                    }}
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Cinematic Aspect Ratio Matte Letterbox (2.39:1 Scope) — GPU scaleY */}
                  <div
                    aria-hidden="true"
                    style={{ transform: `scaleY(${isScope ? 1 : 0})` }}
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-7 origin-top bg-zinc-950/95 border-b border-red-500/35 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <div
                    aria-hidden="true"
                    style={{ transform: `scaleY(${isScope ? 1 : 0})` }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-7 origin-bottom bg-zinc-950/95 border-t border-red-500/35 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />

                  {/* Classic Academy Matte Pillarbox (4:3) — GPU scaleX */}
                  <div
                    aria-hidden="true"
                    style={{ transform: `scaleX(${isAcademy ? 1 : 0})` }}
                    className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 origin-left bg-zinc-950/95 border-r border-red-500/35 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <div
                    aria-hidden="true"
                    style={{ transform: `scaleX(${isAcademy ? 1 : 0})` }}
                    className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 origin-right bg-zinc-950/95 border-l border-red-500/35 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />

                  {/* Interactive Framing Grid Overlays */}
                  {gridMode === "thirds" && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
                    >
                      <div className="absolute inset-y-0 left-1/3 w-px bg-zinc-400/45 dark:bg-zinc-600/50" />
                      <div className="absolute inset-y-0 left-2/3 w-px bg-zinc-400/45 dark:bg-zinc-600/50" />
                      <div className="absolute inset-x-0 top-1/3 h-px bg-zinc-400/45 dark:bg-zinc-600/50" />
                      <div className="absolute inset-x-0 top-2/3 h-px bg-zinc-400/45 dark:bg-zinc-600/50" />
                      {/* Intersection power points */}
                      <span className="absolute left-1/3 top-1/3 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/60 dark:bg-red-500/60" />
                      <span className="absolute left-2/3 top-1/3 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/60 dark:bg-red-500/60" />
                      <span className="absolute left-1/3 top-2/3 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/60 dark:bg-red-500/60" />
                      <span className="absolute left-2/3 top-2/3 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/60 dark:bg-red-500/60" />
                    </div>
                  )}

                  {gridMode === "golden" && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
                    >
                      <div className="absolute inset-y-0 left-[38.2%] w-px bg-red-500/40" />
                      <div className="absolute inset-y-0 left-[61.8%] w-px bg-red-500/40" />
                      <div className="absolute inset-x-0 top-[38.2%] h-px bg-red-500/40" />
                      <div className="absolute inset-x-0 top-[61.8%] h-px bg-red-500/40" />
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="h-full w-full opacity-25 text-red-500"
                      >
                        <line
                          x1="0"
                          y1="100"
                          x2="100"
                          y2="0"
                          stroke="currentColor"
                          strokeWidth="0.4"
                          strokeDasharray="2 2"
                        />
                        <line
                          x1="0"
                          y1="0"
                          x2="100"
                          y2="100"
                          stroke="currentColor"
                          strokeWidth="0.4"
                          strokeDasharray="2 2"
                        />
                      </svg>
                    </div>
                  )}

                  {gridMode === "center" && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-200"
                    >
                      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-zinc-400/50 dark:border-zinc-600/60" />
                      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-zinc-400/50 dark:border-zinc-600/60" />
                      <div className="h-[72%] w-[78%] rounded-sm border border-dashed border-red-500/35" />
                      <div className="absolute flex h-7 w-7 items-center justify-center">
                        <span className="h-px w-5 bg-red-600/75 dark:bg-red-500/75" />
                        <span className="absolute h-5 w-px bg-red-600/75 dark:bg-red-500/75" />
                      </div>
                    </div>
                  )}

                  {/* Minimalist optical corner framing marks adapting to aspect ratio */}
                  <span
                    aria-hidden="true"
                    style={{
                      transform: `translate3d(${isAcademy ? "48px" : "0px"}, ${
                        isScope ? "28px" : "0px"
                      }, 0)`,
                    }}
                    className="pointer-events-none absolute left-3 top-3 z-30 h-3 w-3 border-l border-t border-red-600/80 dark:border-red-500/80 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      transform: `translate3d(${isAcademy ? "-48px" : "0px"}, ${
                        isScope ? "28px" : "0px"
                      }, 0)`,
                    }}
                    className="pointer-events-none absolute right-3 top-3 z-30 h-3 w-3 border-r border-t border-red-600/80 dark:border-red-500/80 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      transform: `translate3d(${isAcademy ? "48px" : "0px"}, ${
                        isScope ? "-28px" : "0px"
                      }, 0)`,
                    }}
                    className="pointer-events-none absolute bottom-3 left-3 z-30 h-3 w-3 border-b border-l border-red-600/80 dark:border-red-500/80 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      transform: `translate3d(${isAcademy ? "-48px" : "0px"}, ${
                        isScope ? "-28px" : "0px"
                      }, 0)`,
                    }}
                    className="pointer-events-none absolute bottom-3 right-3 z-30 h-3 w-3 border-b border-r border-red-600/80 dark:border-red-500/80 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />

                  {/* Interactive Visual Metaphor Stage per Exploration */}
                  <div
                    key={activeItem.id}
                    className="frame-settle relative z-10 flex h-full items-center justify-center px-8 py-4"
                  >
                    {activeIndex === 0 && (
                      /* 01: Multi-layer Foreground / Mid-ground / Background Depth Planes */
                      <div
                        aria-hidden="true"
                        className="relative flex w-full max-w-sm items-center justify-center h-full"
                      >
                        <div
                          style={{
                            transform: `translate3d(${pointer.tiltX * 0.45}px, ${
                              scrollParallax * 10 + pointer.tiltY * 0.45
                            }px, 0)`,
                          }}
                          className={`absolute h-20 w-52 sm:w-60 rounded-md border border-zinc-300/90 dark:border-zinc-700/80 bg-zinc-200/40 dark:bg-zinc-900/50 transition-transform ease-out ${
                            isDragShutter ? "duration-500" : "duration-200"
                          }`}
                        >
                          <span className="absolute right-2.5 top-1.5 font-mono text-[9px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                            Background
                          </span>
                        </div>
                        <div
                          style={{
                            transform: `translate3d(${pointer.tiltX * 0.85}px, ${
                              scrollParallax * -4 + pointer.tiltY * 0.85
                            }px, 0)`,
                          }}
                          className={`absolute h-20 w-40 sm:w-48 translate-x-3 translate-y-2 rounded-md border border-zinc-400/80 dark:border-zinc-600/80 bg-white/70 dark:bg-[#141418]/80 transition-transform ease-out ${
                            isDragShutter ? "duration-500" : "duration-200"
                          }`}
                        >
                          <span className="absolute right-2.5 top-1.5 font-mono text-[9px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            Mid-Ground
                          </span>
                        </div>
                        {isDragShutter && (
                          <div
                            style={{
                              transform: `translate3d(${pointer.tiltX * 1.15}px, ${
                                scrollParallax * -10 + pointer.tiltY * 1.15
                              }px, 0)`,
                            }}
                            className="absolute h-14 w-32 sm:w-36 -translate-x-2.5 translate-y-2.5 rounded-md border border-red-500/35 bg-red-600/5 transition-transform duration-700 ease-out"
                          />
                        )}
                        <div
                          style={{
                            transform: `translate3d(${pointer.tiltX * 1.35}px, ${
                              scrollParallax * -14 + pointer.tiltY * 1.35
                            }px, 0)`,
                          }}
                          className={`relative flex h-14 w-32 sm:w-36 -translate-x-4 translate-y-3 items-center justify-between rounded-md border border-red-600/80 dark:border-red-500/80 bg-white/95 dark:bg-[#18181d] px-3 transition-transform ease-out ${
                            isDragShutter ? "duration-500" : "duration-200"
                          }`}
                        >
                          <span className="font-mono text-[9px] uppercase tracking-wider text-red-600 dark:text-red-400">
                            Foreground
                          </span>
                          <span className="h-2.5 w-2.5 rounded-full border border-red-600 dark:border-red-500" />
                        </div>
                      </div>
                    )}

                    {activeIndex === 1 && (
                      /* 02: Gimbal Horizon & Controlled Tracking Arc */
                      <div
                        aria-hidden="true"
                        className="relative flex w-full max-w-sm flex-col items-center justify-center h-full"
                      >
                        <div
                          style={{
                            transform: `rotate(${pointer.tiltX * 0.25}deg)`,
                          }}
                          className={`relative flex w-full items-center justify-center transition-transform ${
                            isDragShutter ? "duration-500" : "duration-200"
                          }`}
                        >
                          <div className="h-px w-full bg-zinc-300 dark:bg-zinc-700" />
                          {isDragShutter && (
                            <div
                              style={{ animationDelay: "-240ms" }}
                              className="gimbal-glide-drag absolute flex items-center gap-2 rounded-md border border-red-500/35 bg-red-600/10 px-3 py-1.5 opacity-45"
                            >
                              <Compass className="h-3.5 w-3.5 text-red-500/60" />
                              <span className="font-mono text-[10px] uppercase tracking-wider text-red-500/60">
                                Stabilized Motion
                              </span>
                            </div>
                          )}
                          <div
                            className={`${
                              isDragShutter ? "gimbal-glide-drag" : "gimbal-glide"
                            } absolute flex items-center gap-2 rounded-md border border-red-600/80 dark:border-red-500/80 bg-white dark:bg-[#16161b] px-3 py-1.5`}
                          >
                            <Compass className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                              Stabilized Motion
                            </span>
                          </div>
                        </div>
                        <div className="mt-7 flex w-full justify-between font-mono text-[9px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                          <span>Placement</span>
                          <span>Tracking Arc</span>
                          <span>Gimbal Level</span>
                        </div>
                      </div>
                    )}

                    {activeIndex === 2 && (
                      /* 03: Rule-of-Thirds Reticle & Unconventional Perspective */
                      <div
                        aria-hidden="true"
                        className="relative flex h-full w-full max-w-sm flex-col justify-between py-2"
                      >
                        <div className="relative flex-1">
                          <div
                            style={{
                              transform: `translate3d(${pointer.tiltX * 0.9}px, ${
                                pointer.tiltY * 0.9
                              }px, 0)`,
                            }}
                            className={`absolute right-[10%] top-[18%] flex items-center gap-3 transition-transform ease-out ${
                              isDragShutter ? "duration-500" : "duration-200"
                            }`}
                          >
                            <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-red-600/70 dark:border-red-500/70">
                              {isDragShutter && (
                                <span className="absolute inset-0 scale-125 rounded-full border border-red-500/35" />
                              )}
                              <div className="h-4 w-4 rounded-full border border-red-600 dark:border-red-400" />
                              <span className="absolute -left-2.5 h-px w-2 bg-red-600/60" />
                              <span className="absolute -right-2.5 h-px w-2 bg-red-600/60" />
                            </div>
                            <div className="text-left">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-red-600 dark:text-red-400">
                                Focal Subject
                              </p>
                              <p className="font-mono text-[9px] text-zinc-500 dark:text-zinc-400">
                                Why the frame works
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          Off-Center Balance · Candid Observation
                        </div>
                      </div>
                    )}

                    {activeIndex === 3 && (
                      /* 04: Editorial Cut Timeline & Scene Pacing */
                      <div
                        aria-hidden="true"
                        className="relative flex w-full max-w-sm flex-col justify-center gap-2.5"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-12 font-mono text-[9px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                            Shot A
                          </span>
                          <div
                            className={`${
                              isDragShutter ? "cut-breathe-drag shadow-[0_0_12px_rgba(220,38,38,0.2)]" : "cut-breathe"
                            } h-3 flex-1 rounded-xs border border-red-600/70 bg-red-600/20 dark:bg-red-500/20`}
                          />
                          <div className="h-3 w-14 rounded-xs border border-zinc-300 dark:border-zinc-700 bg-zinc-200/70 dark:bg-zinc-800/80" />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-12 font-mono text-[9px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                            Shot B
                          </span>
                          <div className="h-3 w-16 rounded-xs border border-zinc-300 dark:border-zinc-700 bg-zinc-200/70 dark:bg-zinc-800/80" />
                          <div
                            style={{ animationDelay: "400ms" }}
                            className={`${
                              isDragShutter ? "cut-breathe-drag shadow-[0_0_12px_rgba(220,38,38,0.2)]" : "cut-breathe"
                            } h-3 flex-1 rounded-xs border border-red-600/70 bg-red-600/25 dark:bg-red-500/25`}
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-12 font-mono text-[9px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                            Rhythm
                          </span>
                          <div
                            style={{ animationDelay: "800ms" }}
                            className={`${
                              isDragShutter ? "cut-breathe-drag shadow-[0_0_12px_rgba(220,38,38,0.18)]" : "cut-breathe"
                            } h-3 w-24 rounded-xs border border-red-600/50 bg-red-600/15 dark:bg-red-500/15`}
                          />
                          <div className="h-3 flex-1 rounded-xs border border-zinc-300 dark:border-zinc-700 bg-zinc-200/70 dark:bg-zinc-800/80" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Interactive Framing Grid, Aspect Ratio & Shutter Angle Controls */}
                <div className="mt-3 mb-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <Grid3x3 className="h-3 w-3" aria-hidden="true" />
                      <span>Grid</span>
                    </span>
                    <div
                      role="group"
                      aria-label="Framing grid overlay"
                      className="inline-flex items-center gap-0.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#0b0b0e] p-0.5"
                    >
                      {GRID_OPTIONS.map((opt) => {
                        const selected = gridMode === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setGridMode(opt.id)}
                            className={`min-h-[28px] rounded px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                              selected
                                ? "bg-red-600 text-white"
                                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      <span>Ratio</span>
                    </span>
                    <div
                      role="group"
                      aria-label="Cinematic aspect ratio"
                      className="inline-flex items-center gap-0.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#0b0b0e] p-0.5"
                    >
                      {ASPECT_OPTIONS.map((opt) => {
                        const selected = aspectMode === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={selected}
                            title={opt.hint}
                            onClick={() => setAspectMode(opt.id)}
                            className={`min-h-[28px] rounded px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                              selected
                                ? "bg-red-600 text-white"
                                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <Aperture className="h-3 w-3" aria-hidden="true" />
                      <span>Shutter</span>
                    </span>
                    <div
                      role="group"
                      aria-label="Cinematic shutter angle"
                      className="inline-flex items-center gap-0.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#0b0b0e] p-0.5"
                    >
                      {SHUTTER_OPTIONS.map((opt) => {
                        const selected = shutterMode === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={selected}
                            title={opt.hint}
                            onClick={() => setShutterMode(opt.id)}
                            className={`min-h-[28px] rounded px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                              selected
                                ? "bg-red-600 text-white"
                                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <Palette className="h-3 w-3" aria-hidden="true" />
                      <span>Grade</span>
                    </span>
                    <div
                      role="group"
                      aria-label="Cinematic color grade preset"
                      className="inline-flex flex-wrap items-center gap-0.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#0b0b0e] p-0.5"
                    >
                      {GRADE_OPTIONS.map((opt) => {
                        const selected = gradeMode === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={selected}
                            title={opt.hint}
                            onClick={() => setGradeMode(opt.id)}
                            className={`inline-flex min-h-[28px] items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                              selected
                                ? "bg-red-600 text-white"
                                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`h-2 w-2 rounded-xs ${opt.swatch} ${
                                selected ? "ring-1 ring-white/80" : ""
                              }`}
                            />
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    {activeAspectInfo.hint} · {activeShutterInfo.hint} · {activeGradeInfo.hint}
                  </span>
                </div>

                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {beyondTheCode.subtitle}
                </p>
                <p className="mt-3 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {beyondTheCode.narrative}
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-7 sm:grid-cols-3">
                {beyondTheCode.summaryFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium leading-snug text-zinc-900 dark:text-zinc-100">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>

          {/* Right Interactive Creative Lens Explorer */}
          <Reveal variant="right" delayMs={80} className="lg:col-span-5 flex">
            <div className="flex w-full flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    Areas of Creative Exploration
                  </p>
                  <span className="font-mono text-[11px] tabular-nums text-red-600 dark:text-red-500">
                    {activeItem.index} / {String(explorations.length).padStart(2, "0")}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Filmmaking and photography explorations"
                  className="mt-4 space-y-2.5"
                >
                  {explorations.map((item, idx) => {
                    const Icon = FACET_ICONS[idx % FACET_ICONS.length];
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setActiveIndex(idx)}
                        className={`group flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                          isSelected
                            ? "border-red-600/80 dark:border-red-500/80 bg-zinc-50 dark:bg-[#16161b]"
                            : "border-zinc-200 dark:border-zinc-800 bg-transparent hover:border-red-500/40"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-transform duration-200 group-hover:scale-105 ${
                              isSelected
                                ? "border-red-600/60 bg-red-600/10 text-red-600 dark:text-red-400"
                                : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="truncate font-display text-base font-bold uppercase tracking-wide text-zinc-900 dark:text-zinc-100">
                            {item.title}
                          </span>
                        </span>
                        <span className="flex items-center gap-2.5 shrink-0">
                          <span
                            className={`rounded border px-1.5 py-0.5 font-mono text-[10px] tabular-nums whitespace-nowrap ${
                              isSelected
                                ? "border-red-500/40 bg-red-600/8 dark:bg-red-500/10 text-red-600 dark:text-red-400"
                                : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400"
                            }`}
                          >
                            {item.lensSpec}
                          </span>
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              isSelected
                                ? "text-red-600 dark:text-red-400"
                                : "text-zinc-400 dark:text-zinc-500"
                            }`}
                          >
                            {item.index}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeItem && (
                <div
                  key={activeItem.id}
                  role="region"
                  aria-live="polite"
                  aria-label="Selected creative exploration details"
                  className="frame-settle mt-5 border-t border-zinc-200 dark:border-zinc-800 pt-4"
                >
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {activeItem.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {activeItem.focusPoints.map((point, idx) => (
                      <Fragment key={point}>
                        {idx > 0 && (
                          <span
                            aria-hidden="true"
                            className="text-red-600 dark:text-red-500"
                          >
                            ·
                          </span>
                        )}
                        <span>{point}</span>
                      </Fragment>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Interactive Multi-Shot Storyboard Timeline Preview Viewer */}
        <Reveal delayMs={120} className="mt-6">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 sm:p-8">
            <div className="flex flex-col gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Clapperboard
                    className="h-3.5 w-3.5 text-red-600 dark:text-red-500"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    {storyboard.title}
                  </p>
                </div>
                <p className="mt-1 font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50">
                  {storyboard.sequenceName}{" "}
                  <span className="font-mono text-xs font-normal tracking-wider text-zinc-500 dark:text-zinc-400">
                    · {shots.length} Shots · {storyboard.totalDuration}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden md:inline font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mr-1">
                  {activeShot.lensSpec} · {aspectMode} · {activeGradeInfo.label}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveShotIndex(
                      (prev) => (prev - 1 + shots.length) % shots.length
                    )
                  }
                  aria-label="Previous storyboard shot"
                  className="inline-flex min-h-[32px] items-center gap-1 rounded border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#16161b] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-700 dark:text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveShotIndex((prev) => (prev + 1) % shots.length)
                  }
                  aria-label="Next storyboard shot"
                  className="inline-flex min-h-[32px] items-center gap-1 rounded border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#16161b] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-700 dark:text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
              {/* Left: Live Graded Storyboard Composition Preview */}
              <div className="lg:col-span-5">
                <div
                  data-viewfinder="true"
                  className={`relative h-48 w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#09090c] p-5 select-none transition-[filter] duration-300 ${activeGradeInfo.canvasFilter}`}
                >
                  {activeGradeInfo.washStyle !== "none" && (
                    <div
                      aria-hidden="true"
                      style={{ background: activeGradeInfo.washStyle }}
                      className="pointer-events-none absolute inset-0 z-10"
                    />
                  )}

                  {/* Inherited Aspect Ratio Mattes */}
                  <div
                    aria-hidden="true"
                    style={{ transform: `scaleY(${isScope ? 1 : 0})` }}
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-6 origin-top bg-zinc-950/95 border-b border-red-500/35 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <div
                    aria-hidden="true"
                    style={{ transform: `scaleY(${isScope ? 1 : 0})` }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-6 origin-bottom bg-zinc-950/95 border-t border-red-500/35 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <div
                    aria-hidden="true"
                    style={{ transform: `scaleX(${isAcademy ? 1 : 0})` }}
                    className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 origin-left bg-zinc-950/95 border-r border-red-500/35 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <div
                    aria-hidden="true"
                    style={{ transform: `scaleX(${isAcademy ? 1 : 0})` }}
                    className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 origin-right bg-zinc-950/95 border-l border-red-500/35 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />

                  {/* Storyboard Shot Schematic */}
                  <div
                    key={activeShot.id}
                    className="frame-settle relative z-10 flex h-full items-center justify-center px-6 py-2"
                  >
                    {activeShotIndex === 0 && (
                      /* Shot 01: Wide Establishing Doorway Frame */
                      <div
                        aria-hidden="true"
                        className="relative flex h-full w-full max-w-[260px] items-center justify-center border border-zinc-400/50 dark:border-zinc-700/80"
                      >
                        <div className="h-[74%] w-[64%] border border-zinc-500/60 dark:border-zinc-600/80 bg-zinc-200/40 dark:bg-zinc-900/50 flex items-center justify-center">
                          <div className="h-9 w-5 rounded-t-full border border-red-600/80 dark:border-red-500/80 bg-red-600/10" />
                        </div>
                        <span className="absolute left-2 top-1.5 font-mono text-[8px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          24mm · Doorway Frame
                        </span>
                      </div>
                    )}

                    {activeShotIndex === 1 && (
                      /* Shot 02: Low-Angle Gimbal Push on Left Third */
                      <div
                        aria-hidden="true"
                        className="relative flex h-full w-full max-w-[260px] items-center justify-between px-4"
                      >
                        <div className="h-full w-px bg-zinc-300/70 dark:bg-zinc-700/70" />
                        <div className="absolute left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-8 items-center justify-center rounded-sm border border-red-600/80 dark:border-red-500/80 bg-white/80 dark:bg-[#17171c]">
                          <span className="h-2.5 w-2.5 rounded-full bg-red-600 dark:bg-red-500" />
                        </div>
                        <div className="ml-auto flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          <span>Push Vector</span>
                          <ArrowRight className="h-3 w-3 text-red-600 dark:text-red-400" />
                        </div>
                      </div>
                    )}

                    {activeShotIndex === 2 && (
                      /* Shot 03: Shallow Focus Detail Cutaway (50mm f/1.4) */
                      <div
                        aria-hidden="true"
                        className="relative flex h-full w-full max-w-[260px] items-center justify-center"
                      >
                        <span className="absolute left-6 top-4 h-7 w-7 rounded-full border border-zinc-400/40 dark:border-zinc-600/40 bg-zinc-300/20 dark:bg-zinc-700/20" />
                        <span className="absolute right-8 bottom-4 h-9 w-9 rounded-full border border-red-500/30 bg-red-500/10" />
                        <div className="relative flex h-14 w-28 items-center justify-center rounded border border-red-600/80 dark:border-red-500/80 bg-white/85 dark:bg-[#18181d]">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-red-600 dark:text-red-400">
                            Focus Plane · f/1.4
                          </span>
                        </div>
                      </div>
                    )}

                    {activeShotIndex === 3 && (
                      /* Shot 04: 85mm Telephoto Exit Hold */
                      <div
                        aria-hidden="true"
                        className="relative flex h-full w-full max-w-[260px] flex-col items-center justify-center gap-2"
                      >
                        <div className="flex w-full items-center justify-between border-b border-zinc-400/50 dark:border-zinc-700 pb-2">
                          <span className="h-10 w-5 rounded-xs border border-zinc-500/60 dark:border-zinc-600 bg-zinc-300/40 dark:bg-zinc-800/60" />
                          <span className="h-12 w-12 rounded-full border border-dashed border-red-600/70 dark:border-red-500/70 flex items-center justify-center font-mono text-[8px] uppercase text-red-600 dark:text-red-400">
                            2s Hold
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
                        </div>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          85mm Compression · Exit Beat
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right: Proportional Timeline Scrubber + Active Shot Breakdown */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                {/* Proportional Multi-Shot Timeline Strip */}
                <div
                  role="group"
                  aria-label="Storyboard shot timeline"
                  className="grid grid-cols-2 gap-2 sm:flex sm:items-stretch"
                >
                  {shots.map((shot, idx) => {
                    const isSelected = idx === activeShotIndex;
                    return (
                      <button
                        key={shot.id}
                        type="button"
                        aria-pressed={isSelected}
                        style={{ flexGrow: shot.widthWeight }}
                        onClick={() => setActiveShotIndex(idx)}
                        className={`relative flex flex-col justify-between rounded-md border p-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                          isSelected
                            ? "border-red-600/80 dark:border-red-500/80 bg-zinc-50 dark:bg-[#16161b]"
                            : "border-zinc-200 dark:border-zinc-800 bg-transparent hover:border-red-500/40"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 top-0 h-0.5 rounded-t-md transition-opacity ${
                            isSelected
                              ? "bg-red-600 dark:bg-red-500 opacity-100"
                              : "opacity-0"
                          }`}
                        />
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[10px] tabular-nums ${
                              isSelected
                                ? "text-red-600 dark:text-red-400"
                                : "text-zinc-400 dark:text-zinc-500"
                            }`}
                          >
                            {shot.index}
                          </span>
                          <span className="font-mono text-[10px] tabular-nums text-zinc-500 dark:text-zinc-400">
                            {shot.duration}
                          </span>
                        </div>
                        <p className="mt-2 font-display text-sm font-bold uppercase tracking-wide text-zinc-900 dark:text-zinc-100 truncate">
                          {shot.shortLabel}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] tabular-nums text-zinc-500 dark:text-zinc-400">
                          {shot.lensSpec}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Active Shot Details Panel */}
                {activeShot && (
                  <div
                    key={activeShot.id}
                    role="region"
                    aria-live="polite"
                    aria-label="Selected storyboard shot breakdown"
                    className="frame-settle rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#0d0d10] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
                      <span className="font-display text-lg font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-50">
                        Shot {activeShot.index} · {activeShot.shotType}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-red-600 dark:text-red-400">
                        {activeShot.timecode} · {activeShot.movement}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {activeShot.intent}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span className="text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                        Continuity:
                      </span>{" "}
                      {activeShot.continuity}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
