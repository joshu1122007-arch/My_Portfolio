import type { PointerEvent } from "react";

function prefersReduced(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Updates CSS custom properties (--mx, --my) directly on the hovered card
 * so cursor-tracking spotlight sheen runs at native refresh rate with zero re-renders.
 */
export function handleSheenPointerMove(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse" || prefersReduced()) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  event.currentTarget.style.setProperty("--mx", `${x}px`);
  event.currentTarget.style.setProperty("--my", `${y}px`);
}

/**
 * Applies a subtle magnetic pull (up to ±5px) toward the fine mouse pointer
 * on interactive CTA buttons.
 */
export function handleMagneticMove(
  event: PointerEvent<HTMLElement>,
  strength = 4.5
) {
  if (event.pointerType !== "mouse" || prefersReduced()) return;
  const rect = event.currentTarget.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const relX = (event.clientX - rect.left) / rect.width - 0.5;
  const relY = (event.clientY - rect.top) / rect.height - 0.5;
  event.currentTarget.style.transform = `translate3d(${(
    relX *
    strength *
    2
  ).toFixed(2)}px, ${(relY * strength * 2).toFixed(2)}px, 0)`;
}

export function resetMagneticMove(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.transform = "";
}
