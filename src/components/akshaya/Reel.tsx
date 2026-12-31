import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { services } from "./content";
import { films, reel } from "./films";
import { prefersStill } from "./motion";

/** Matches the upright layout in akshaya.css. */
const UPRIGHT = "(max-aspect-ratio: 1/1)";

const chapterAt = (seconds: number) =>
  reel.chapters.reduce((found, from, i) => (seconds >= from - 0.02 ? i : found), 0);

/** The frames that flicker past while the film opens. */
const montage = [
  films.film,
  films.powder,
  films.dance,
  films.draw,
  films.cut,
  films.wire,
  films.set,
];

/**
 * The showreel, filling the first screen, with an index of the six services along its foot:
 * it follows the film, and pressing a service jumps to its scenes. The first time, a small
 * frame runs through a montage and then opens to the full picture.
 */
export function Reel({
  playing,
  first,
  children,
}: {
  playing: boolean;
  first: boolean;
  children: ReactNode;
}) {
  const film = useRef<HTMLVideoElement>(null);
  const index = useRef<HTMLUListElement>(null);
  const [chapter, setChapter] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = film.current;
    if (!el) return;
    const upright = window.matchMedia(UPRIGHT);
    const choose = () => {
      el.src = (upright.matches ? reel.tall : reel.wide).src;
    };
    choose();
    upright.addEventListener("change", choose);
    return () => upright.removeEventListener("change", choose);
  }, []);

  useEffect(() => {
    const el = film.current;
    if (!el || !playing) return;
    const still = prefersStill();
    let frame = 0;
    const follow = () => {
      const now = el.currentTime;
      const at = chapterAt(now);
      const from = reel.chapters[at] ?? 0;
      const to = reel.chapters[at + 1] ?? reel.length;
      index.current?.style.setProperty("--done", ((now - from) / (to - from)).toFixed(3));
      setChapter(at);
      if (!still) frame = requestAnimationFrame(follow);
    };
    if (still) {
      el.addEventListener("seeked", follow);
      return () => el.removeEventListener("seeked", follow);
    }
    el.muted = true;
    const start = () => el.play().catch(() => undefined);
    const sight = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry?.isIntersecting) {
        void start();
        follow();
      } else el.pause();
    });
    sight.observe(el);
    // Turning a phone changes the file, which has to be started again.
    el.addEventListener("loadeddata", start);
    return () => {
      cancelAnimationFrame(frame);
      sight.disconnect();
      el.removeEventListener("loadeddata", start);
      el.pause();
    };
  }, [playing]);

  return (
    <div className={first ? "frame on-film reel is-first" : "frame on-film reel"}>
      <picture>
        <source media={UPRIGHT} srcSet={reel.tall.still} />
        <img src={reel.wide.still} alt="" fetchPriority="high" />
      </picture>
      <video
        ref={film}
        className={ready ? "is-ready" : undefined}
        onLoadedData={() => setReady(true)}
        muted
        loop
        playsInline
        preload="auto"
        role="img"
        aria-label="A showreel of film shoots, design, animation and web work"
      />
      {first && (
        <div className="montage" aria-hidden="true">
          {montage.map((shot, i) => (
            <img
              key={shot.src}
              src={shot.still}
              alt=""
              style={{ "--i": i, objectPosition: shot.focus } as CSSProperties}
            />
          ))}
        </div>
      )}
      <div className="hero-copy">
        {children}
        <ul className="reel-index" ref={index} aria-label="In this film">
          {services.map((service, i) => (
            <li key={service.id}>
              <button
                type="button"
                aria-pressed={i === chapter}
                onClick={() => {
                  if (film.current) film.current.currentTime = (reel.chapters[i] ?? 0) + 0.01;
                }}
              >
                <span>{service.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
