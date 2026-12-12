import { type MouseEvent, useEffect, useState } from "react";

export type RoutePath =
  | "/"
  | "/projects"
  | "/about"
  | "/skills"
  | "/education"
  | "/contact";

const VALID_ROUTES = new Set<RoutePath>([
  "/",
  "/projects",
  "/about",
  "/skills",
  "/education",
  "/contact",
]);

const NAVIGATE_EVENT = "portfolio:navigate";

export function normalizeRoute(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  return VALID_ROUTES.has(cleaned as RoutePath)
    ? (cleaned as RoutePath)
    : "/";
}

export function getCurrentRoute(): RoutePath {
  if (typeof window === "undefined") return "/";
  return normalizeRoute(window.location.pathname);
}

export function navigateTo(path: string): void {
  if (typeof window === "undefined") return;
  const target = normalizeRoute(path);
  const current = normalizeRoute(window.location.pathname);

  if (target !== current) {
    window.history.pushState({}, "", target);
  }
  window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT, { detail: target }));
  window.scrollTo({ top: 0, behavior: "auto" });
}

export function handleRouteClick(path: string) {
  return (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    navigateTo(path);
  };
}

export function useRoute(): RoutePath {
  const [route, setRoute] = useState<RoutePath>(getCurrentRoute);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(getCurrentRoute());
    };

    const handleCustomNavigate = (event: Event) => {
      const custom = event as CustomEvent<RoutePath>;
      setRoute(custom.detail ?? getCurrentRoute());
    };

    window.addEventListener("popstate", syncRoute);
    window.addEventListener(NAVIGATE_EVENT, handleCustomNavigate);
    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener(NAVIGATE_EVENT, handleCustomNavigate);
    };
  }, []);

  return route;
}
