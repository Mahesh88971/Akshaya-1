import type { CSSProperties } from "react";

const CHOICE = "akshaya-motion";
const SEEN = "akshaya-opening-seen";

/** Storage can be blocked by the browser; the site then simply forgets. */
function attempt<T>(action: () => T): T | null {
  try {
    return action();
  } catch {
    return null;
  }
}

/**
 * Whether to keep the page still. Everyone gets full motion, whatever their system
 * setting, unless they turned it off here with the footer switch or a `?motion=off` link.
 */
export function prefersStill(): boolean {
  const asked = new URLSearchParams(window.location.search).get("motion");
  if (asked === "on" || asked === "off") attempt(() => localStorage.setItem(CHOICE, asked));
  const choice = asked ?? attempt(() => localStorage.getItem(CHOICE));
  return choice === "off";
}

/** Saves the choice and starts the page again from the top, opening included. */
export function chooseMotion(on: boolean) {
  attempt(() => localStorage.setItem(CHOICE, on ? "on" : "off"));
  attempt(() => sessionStorage.removeItem(SEEN));
  window.history.scrollRestoration = "manual";
  window.location.assign(window.location.pathname);
}

let seenHere = false;

/** Reloading the home page plays the opening again; coming back to it does not. */
export function openingSeen(): boolean {
  if (seenHere) return true;
  const [visit] = performance.getEntriesByType("navigation");
  if (visit instanceof PerformanceNavigationTiming && visit.type === "reload") return false;
  return attempt(() => sessionStorage.getItem(SEEN)) === "yes";
}

export function markOpeningSeen() {
  seenHere = true;
  attempt(() => sessionStorage.setItem(SEEN, "yes"));
}

/** Holds an entrance back, so that neighbours follow one another. */
export const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;
