import { useEffect, useRef, useState, type CSSProperties } from "react";

import logoMark from "@/assets/brand/akshaya-logo.svg";
import tagline from "@/assets/brand/layer-tagline.svg";
import introFilm from "@/assets/videos/logo-intro-akshaya-v3.mp4";
import { Loop } from "./Loop";
import { Reel } from "./Reel";
import { Shell, useBrowserLayoutEffect } from "./Shell";
import type { FilmName } from "./films";
import { delay, markOpeningSeen, openingSeen, prefersStill } from "./motion";
import { playOpening, restingWater } from "./opening";
import { ButtonLink, Photo } from "./parts";
import { createWater, trailRipples } from "./water";

/** The words that carry a small moving picture after them. */
const clips: Record<number, FilmName> = { 3: "draw", 7: "cut" };

const promise =
  "From the first idea to the final frame, AKSHAYA brings businesses and creative talent together to create work that makes an impression.";

export function Home() {
  // opening: the film is playing; arriving: the page is rising in; open: at rest.
  const [phase, setPhase] = useState<"opening" | "arriving" | "open">("opening");
  // True once the logo film has played in this visit, so the reel opens with its montage.
  const [first, setFirst] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLImageElement>(null);

  useBrowserLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const finish = () => {
      setPhase("open");
      markOpeningSeen();
    };
    const film = overlay.current;
    if (prefersStill() || openingSeen() || window.scrollY > 40 || !film || !logo.current) {
      finish();
      return;
    }

    // The water belongs to the opening; the showreel opens over it.
    const rest = restingWater(canvas.clientWidth / Math.max(1, canvas.clientHeight));
    const water = createWater(canvas, { ...rest, flow: -6 });
    const stopTrail = water ? trailRipples(film, water) : undefined;
    let drained = false;
    const drain = () => {
      if (drained) return;
      drained = true;
      stopTrail?.();
      water?.destroy();
    };
    let timer = 0;
    const stopOpening = playOpening({
      water,
      overlay: film,
      home: logo.current,
      onReveal: () => {
        setFirst(true);
        setPhase("arriving");
      },
      onDone: () => {
        finish();
        timer = window.setTimeout(drain, 1500);
      },
    });
    return () => {
      window.clearTimeout(timer);
      stopOpening();
      drain();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-opening", phase === "opening");
    return () => document.documentElement.classList.remove("is-opening");
  }, [phase]);

  const words = promise.split(" ");

  return (
    <Shell
      phase={phase}
      logoRef={logo}
      overlay={
        phase !== "open" && (
          <div className="opening" ref={overlay}>
            <div className="opening-frame" data-part="frame">
              <video
                src={introFilm}
                data-part="film"
                muted
                playsInline
                preload="none"
                aria-hidden="true"
              />
              <canvas data-part="screen" aria-hidden="true" />
              <div className="opening-lockup" data-part="lockup">
                <img src={logoMark} alt="Akshaya" />
                <img src={tagline} alt="" data-part="tagline" />
              </div>
            </div>
            <button type="button" className="opening-skip" data-part="skip">
              Skip intro
            </button>
          </div>
        )
      }
    >
      <section className="hero">
        <canvas className="water" ref={canvasRef} aria-hidden="true" />
        <Reel playing={phase !== "opening"} first={first}>
          <h1>
            {["Where Creativity", "Finds Its People."].map((line, row) => (
              <span className="line" key={line}>
                <span style={delay(row * 0.13)}>{line} </span>
              </span>
            ))}
          </h1>
          <div className="hero-side">
            <p>
              Bringing businesses and exceptional creative talent together to turn ideas into
              meaningful visual experiences.
            </p>
            <div className="hero-actions">
              <ButtonLink to="/contact">Hire Creators</ButtonLink>
              <ButtonLink tone="line" to="/contact" search={{ role: "creative" }}>
                Connect With Akshaya Creative Network
              </ButtonLink>
            </div>
          </div>
        </Reel>
      </section>

      <section className="intro">
        <h2 className="sweep" data-progress>
          Creativity, Connected.
        </h2>
        <div className="wrap">
          <p className="promise" data-progress style={{ "--n": words.length } as CSSProperties}>
            {words.map((word, i) => {
              const clip = clips[i];
              return (
                <span key={i} style={{ "--i": i } as CSSProperties}>
                  {word}{" "}
                  {clip && (
                    <span className="inline-film">
                      <Loop name={clip} />
                    </span>
                  )}
                </span>
              );
            })}
          </p>
          <div className="intro-more">
            <div className="opens">
              <Photo name="camera" sizes="(max-width: 819px) 94vw, 60vw" />
            </div>
            <div className="rv">
              <p>
                Great ideas deserve exceptional execution. AKSHAYA connects businesses with talented
                creative professionals to bring meaningful ideas to life.
              </p>
              <ButtonLink tone="line" to="/about">
                About Akshaya
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

    </Shell>
  );
}
