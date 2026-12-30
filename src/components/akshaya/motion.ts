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
 * Whether to keep the page still. Follows the visitor's system setting unless they
 * chose otherwise here, with the footer switch or a `?motion=on` / `?motion=off` link.
 */
export function prefersStill(): boolean {
  const asked = new URLSearchParams(window.location.search).get("motion");
  if (asked === "on" || asked === "off") attempt(() => localStorage.setItem(CHOICE, asked));
  const choice = asked ?? attempt(() => localStorage.getItem(CHOICE));
  if (choice === "on") return false;
  if (choice === "off") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Saves the choice and starts the page again from the top, opening included. */
export function chooseMotion(on: boolean) {
  attempt(() => localStorage.setItem(CHOICE, on ? "on" : "off"));
  attempt(() => sessionStorage.removeItem(SEEN));
  window.history.scrollRestoration = "manual";
  window.location.assign(window.location.pathname);
  if (!window.location.search && !window.location.hash) window.location.reload();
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
