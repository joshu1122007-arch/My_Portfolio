import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "viewfinder" | "text";

function resolveCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return "default";

  if (
    target.closest(
      'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]'
    )
  ) {
    return "text";
  }

  if (
    target.closest(
      'a, button, [role="button"], summary, select, label[for], [data-cursor="pointer"]'
    )
  ) {
    return "interactive";
  }

  if (target.closest('[data-cursor="frame"], img, [data-viewfinder="true"]')) {
    return "viewfinder";
  }

  return "default";
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);
  const [clickBurst, setClickBurst] = useState(0);

  const dotWrapRef = useRef<HTMLDivElement | null>(null);
  const reticleWrapRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>("default");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointerMq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncEligibility = () => {
      const canUse = finePointerMq.matches && !reducedMotionMq.matches;
      setEnabled(canUse);
      if (!canUse) {
        visibleRef.current = false;
        setVisible(false);
        document.documentElement.classList.remove("has-custom-cursor");
      }
    };

    syncEligibility();
    finePointerMq.addEventListener("change", syncEligibility);
    reducedMotionMq.addEventListener("change", syncEligibility);

    return () => {
      finePointerMq.removeEventListener("change", syncEligibility);
      reducedMotionMq.removeEventListener("change", syncEligibility);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let targetX = -120;
    let targetY = -120;
    let currentX = -120;
    let currentY = -120;
    let initialized = false;

    const render = () => {
      const ease = 0.2;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      if (reticleWrapRef.current) {
        reticleWrapRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      if (
        Math.abs(targetX - currentX) > 0.1 ||
        Math.abs(targetY - currentY) > 0.1
      ) {
        rafId = window.requestAnimationFrame(render);
      } else {
        if (reticleWrapRef.current) {
          reticleWrapRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
        }
        rafId = 0;
      }
    };

    const scheduleRender = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      targetX = event.clientX;
      targetY = event.clientY;

      if (!initialized) {
        initialized = true;
        currentX = targetX;
        currentY = targetY;
      }

      if (dotWrapRef.current) {
        dotWrapRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
        document.documentElement.classList.add("has-custom-cursor");
      }

      const nextMode = resolveCursorMode(event.target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }

      scheduleRender();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      setPressed(true);
      setClickBurst((n) => n + 1);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      setPressed(false);
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      setPressed(false);
      document.documentElement.classList.remove("has-custom-cursor");
    };

    const handleTouchStart = () => {
      visibleRef.current = false;
      setVisible(false);
      document.documentElement.classList.remove("has-custom-cursor");
    };

    const handlePointerCancel = () => {
      setPressed(false);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        handleMouseLeave();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerCancel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("blur", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerCancel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("blur", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  const isInteractive = mode === "interactive";
  const isViewfinder = mode === "viewfinder";
  const isText = mode === "text";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Trailing Optical Viewfinder Reticle */}
      <div
        ref={reticleWrapRef}
        className="fixed left-0 top-0 -ml-5 -mt-5 will-change-transform"
      >
        <div
          className={`relative flex h-10 w-10 items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            pressed
              ? "scale-75"
              : isInteractive
                ? "scale-125"
                : isViewfinder
                  ? "scale-140"
                  : isText
                    ? "scale-50 opacity-0"
                    : "scale-100"
          }`}
        >
          {/* Hairline Optical Ring */}
          <span
            className={`absolute inset-1 rounded-full border transition-all duration-200 ${
              isInteractive || isViewfinder
                ? "border-red-600/75 dark:border-red-500/80 bg-red-600/8 dark:bg-red-500/10"
                : "border-zinc-900/20 dark:border-zinc-200/20 bg-transparent"
            }`}
          />

          {/* 4 Crimson Viewfinder Corner Brackets */}
          <span
            className={`absolute left-0.5 top-0.5 h-2 w-2 border-l-[1.5px] border-t-[1.5px] transition-all duration-200 ${
              isInteractive || isViewfinder
                ? "border-red-600 dark:border-red-400 translate-x-0.5 translate-y-0.5"
                : "border-red-600/80 dark:border-red-500/80"
            }`}
          />
          <span
            className={`absolute right-0.5 top-0.5 h-2 w-2 border-r-[1.5px] border-t-[1.5px] transition-all duration-200 ${
              isInteractive || isViewfinder
                ? "border-red-600 dark:border-red-400 -translate-x-0.5 translate-y-0.5"
                : "border-red-600/80 dark:border-red-500/80"
            }`}
          />
          <span
            className={`absolute bottom-0.5 left-0.5 h-2 w-2 border-b-[1.5px] border-l-[1.5px] transition-all duration-200 ${
              isInteractive || isViewfinder
                ? "border-red-600 dark:border-red-400 translate-x-0.5 -translate-y-0.5"
                : "border-red-600/80 dark:border-red-500/80"
            }`}
          />
          <span
            className={`absolute bottom-0.5 right-0.5 h-2 w-2 border-b-[1.5px] border-r-[1.5px] transition-all duration-200 ${
              isInteractive || isViewfinder
                ? "border-red-600 dark:border-red-400 -translate-x-0.5 -translate-y-0.5"
                : "border-red-600/80 dark:border-red-500/80"
            }`}
          />

          {/* Micro Crosshair Ticks when hovering framed media or viewfinder */}
          {isViewfinder && (
            <>
              <span className="absolute -top-1 h-1.5 w-px bg-red-600 dark:bg-red-400" />
              <span className="absolute -bottom-1 h-1.5 w-px bg-red-600 dark:bg-red-400" />
              <span className="absolute -left-1 h-px w-1.5 bg-red-600 dark:bg-red-400" />
              <span className="absolute -right-1 h-px w-1.5 bg-red-600 dark:bg-red-400" />
            </>
          )}

          {/* Shutter Click Pulse Ring */}
          {clickBurst > 0 && (
            <span
              key={clickBurst}
              className="cursor-shutter-pulse absolute inset-0 rounded-full border border-red-600 dark:border-red-400"
            />
          )}
        </div>
      </div>

      {/* Zero-Latency Center Precision Point / Text I-Beam */}
      <div
        ref={dotWrapRef}
        className="fixed left-0 top-0 -ml-2 -mt-2 flex h-4 w-4 items-center justify-center will-change-transform"
      >
        {isText ? (
          <span className="h-5 w-[1.5px] bg-red-600 dark:bg-red-500" />
        ) : (
          <span
            className={`rounded-full transition-all duration-150 ${
              pressed
                ? "h-2 w-2 bg-red-600 dark:bg-red-400"
                : isInteractive || isViewfinder
                  ? "h-1.5 w-1.5 bg-red-600 dark:bg-red-400 ring-2 ring-red-500/30"
                  : "h-1.5 w-1.5 bg-red-600 dark:bg-red-500"
            }`}
          />
        )}
      </div>
    </div>
  );
}
