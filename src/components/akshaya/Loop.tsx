import { useEffect, useRef } from "react";

import { films, type FilmName } from "./films";
import { prefersStill } from "./motion";

/** A silent loop that loads when it is near the screen and plays only while in view. */
export function Loop({
  name,
  className,
  run = true,
}: {
  name: FilmName;
  className?: string;
  /** Hold the first frame while false. */
  run?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const film = films[name];

  useEffect(() => {
    const el = ref.current;
    if (!el || !run || prefersStill()) return;
    el.muted = true;
    const sight = new IntersectionObserver(
      ([entry]) => {
        // A phone saving power may refuse; the still stays in its place.
        if (entry?.isIntersecting) el.play().catch(() => undefined);
        else el.pause();
      },
      { rootMargin: "120px" },
    );
    sight.observe(el);
    return () => {
      sight.disconnect();
      el.pause();
    };
  }, [run]);

  return (
    <video
      ref={ref}
      className={className ? `photo ${className}` : "photo"}
      src={film.src}
      poster={film.still}
      width={1280}
      height={720}
      muted
      loop
      playsInline
      preload="none"
      style={{ objectPosition: film.focus }}
      role="img"
      aria-label={film.alt}
    />
  );
}
