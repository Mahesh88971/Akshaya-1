import { keyFilm } from "./film";
import { heroPose, type Water, type WaterParams } from "./water";

/** The ribbon as it rests in the hero, once the opening is over. */
export function restingWater(aspect: number): WaterParams {
  return { ...heroPose(aspect), flow: 6, pool: -1, strands: 1 };
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const inOut = (n: number) => (n < 0.5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2);
const mix = (a: number, b: number, n: number) => a + (b - a) * n;

/** Seconds into the film when the finished logo has been held long enough. */
const FILM_CUE = 5.1;
/** Seconds to wait for the film to start before continuing without it. */
const PATIENCE = 5;
/** Seconds from the film's last frame to a settled hero. */
const HANDOVER = 1.7;
/** The page is never held longer than this, however slowly the browser is drawing. */
const LIMIT = 15;
/** Extra seconds the still logo is shown when the film could not play. */
const PORTRAIT = 1.6;
const FILM_RATIO = 16 / 9;

interface Stage {
  water: Water | null;
  overlay: HTMLElement;
  /** Where the logo comes to rest: the logo in the navigation bar. */
  home: HTMLElement;
  onReveal: () => void;
  onDone: () => void;
}

/**
 * Plays the logo film, then hands over to the page.
 *
 * The film ends on the official artwork. The vector logo is laid exactly over that
 * last frame (see .opening-lockup), so the swap cannot be seen; it then travels to
 * the navigation at a uniform scale while the water flows into the hero. A click, a
 * key or a scroll moves straight to the handover. A finger does not: touching the water
 * makes ripples, and only the skip button skips. If the film cannot play (some phones
 * refuse while saving power), the logo rises from the water instead.
 */
export function playOpening({ water, overlay, home, onReveal, onDone }: Stage): () => void {
  const part = <T extends HTMLElement>(name: string) =>
    overlay.querySelector<T>(`[data-part="${name}"]`);
  const frameBox = part("frame");
  const film = part<HTMLVideoElement>("film");
  const screen = part<HTMLCanvasElement>("screen");
  const paint = film && screen ? keyFilm(film, screen) : null;
  // Without WebGL the film simply plays on its own background.
  if (!paint) overlay.classList.add("is-plain");
  const lockup = part("lockup");
  const tagline = part("tagline");
  const skip = part("skip");

  let request = 0;
  let last = 0;
  const began = performance.now();
  let leaving = false;
  let cutShort = false;
  let portrait = 0;
  let nextDrop = 1.3;
  let t = 0;
  let revealed = false;
  let flight = { x: 0, y: 0, scale: 1 };

  /** Keeps the whole logo in view and generous in size on every screen shape. */
  const fit = () => {
    if (!frameBox) return;
    const w = overlay.clientWidth;
    const h = overlay.clientHeight;
    const width =
      w / h < 0.85 ? w * 1.65 : Math.min(Math.max(w, h * FILM_RATIO), h * FILM_RATIO * 1.22);
    frameBox.style.width = `${width}px`;
    frameBox.classList.toggle("is-inset", width < w - 1 || width / FILM_RATIO < h - 1);
  };

  const drop = (strength: number) =>
    water?.ripple(window.innerWidth / 2, overlay.clientHeight / 2, strength);

  const leave = (early: boolean, withoutFilm = false) => {
    if (leaving) return;
    leaving = true;
    cutShort = early;
    if (withoutFilm) portrait = PORTRAIT;
    film?.pause();
    if (skip) skip.style.opacity = "0";
    overlay.classList.add("is-leaving");
    if (lockup) {
      const from = lockup.getBoundingClientRect();
      const to = home.getBoundingClientRect();
      flight = { x: to.left - from.left, y: to.top - from.top, scale: to.width / from.width };
    }
    drop(1.4);
  };

  const step = (now: number) => {
    const dt = last ? Math.min((now - last) / 1000, 0.25) : 0;
    last = now;

    if (!leaving) {
      paint?.();
      const started = film !== null && film.currentTime > 0;
      const waited = (now - began) / 1000;
      if (!started && waited > nextDrop) {
        nextDrop = waited + 1.3;
        drop(1);
      }
      if (!started && waited > PATIENCE) leave(true, true);
      else if (film && (film.ended || film.currentTime >= FILM_CUE)) leave(false);
    } else {
      t += dt;
      // Cut short, the logo needs a moment to appear before it can travel.
      const hold = (cutShort ? 0.45 : 0.1) + portrait;
      const end = HANDOVER + portrait;
      const go = inOut(clamp((t - hold) / (end - hold)));
      const fade = clamp(t / (portrait ? 0.9 : 0.4));
      if (lockup) {
        lockup.style.opacity = String(cutShort ? fade : 1);
        lockup.style.transform = `translate(${flight.x * go}px, ${flight.y * go}px) scale(${mix(1, flight.scale, go)})`;
      }
      if (film && !paint) film.style.opacity = String(1 - fade);
      if (screen) screen.style.opacity = String(1 - fade);
      if (tagline) tagline.style.opacity = String(1 - clamp((t - hold) / 0.3));
      if (water)
        water.params.flow = mix(-1.3, 1.7, clamp((t - portrait - 0.15) / (HANDOVER - 0.15)));

      if (!revealed && t > end - 0.8) {
        revealed = true;
        onReveal();
      }
      if (t >= end) {
        finish();
        return;
      }
    }
    request = requestAnimationFrame(step);
  };

  const finish = () => {
    if (water) Object.assign(water.params, restingWater(water.aspect()));
    stop();
    onDone();
  };
  const limit = window.setTimeout(finish, LIMIT * 1000);

  const hurry = () => leave(true);
  const missing = () => leave(true, true);
  const touchScreen = window.matchMedia("(hover: none)").matches;
  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "touch" && !touchScreen) hurry();
  };
  const events = ["keydown", "wheel"] as const;
  events.forEach((name) => window.addEventListener(name, hurry, { passive: true }));
  window.addEventListener("pointerdown", onPointer);
  skip?.addEventListener("click", hurry);
  window.addEventListener("resize", fit);
  film?.addEventListener("error", missing);

  const stop = () => {
    cancelAnimationFrame(request);
    window.clearTimeout(limit);
    film?.pause();
    film?.removeEventListener("error", missing);
    skip?.removeEventListener("click", hurry);
    window.removeEventListener("pointerdown", onPointer);
    window.removeEventListener("resize", fit);
    events.forEach((name) => window.removeEventListener(name, hurry));
  };

  fit();
  drop(1.5);
  if (film) {
    film.muted = true;
    film.play().catch((error: unknown) => {
      // Interrupted by our own pause() is fine; anything else means no autoplay.
      if (!(error instanceof DOMException && error.name === "AbortError")) missing();
    });
  }
  request = requestAnimationFrame(step);
  return stop;
}
