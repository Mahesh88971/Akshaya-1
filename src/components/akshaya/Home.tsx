import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import logoMark from "@/assets/brand/akshaya-logo.svg";
import tagline from "@/assets/brand/layer-tagline.svg";
import introFilm from "@/assets/videos/logo-intro-akshaya-v3.mp4";
import { Invitation } from "./Invitation";
import { ServiceDialog } from "./ServiceDialog";
import { Shell, useBrowserLayoutEffect } from "./Shell";
import { services, type Service } from "./content";
import { markOpeningSeen, openingSeen, prefersStill } from "./motion";
import { playOpening, restingWater } from "./opening";
import { Arrow, ButtonLink, Photo } from "./parts";
import { createWater, trailRipples } from "./water";

const promise =
  "From the first idea to the final frame, AKSHAYA brings businesses and creative talent together to create work that makes an impression.";

const doors = [
  {
    to: "/services",
    photo: "studio",
    title: "Explore our services",
    text: "Six ways to bring your idea to life.",
  },
  {
    to: "/network",
    photo: "team",
    title: "Meet the creative network",
    text: "See how each idea finds the right people.",
  },
  {
    to: "/how-it-works",
    photo: "plan",
    title: "See how it works",
    text: "Three clear steps, from idea to execution.",
  },
] as const;

export function Home() {
  // opening: the film is playing; arriving: the page is rising in; open: at rest.
  const [phase, setPhase] = useState<"opening" | "arriving" | "open">("opening");
  const [service, setService] = useState<Service | null>(null);
  const navigate = useNavigate();
  const hero = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLImageElement>(null);

  useBrowserLayoutEffect(() => {
    const canvas = canvasRef.current;
    const area = hero.current;
    if (!canvas || !area) return;
    const still = prefersStill();
    const skip = still || openingSeen() || window.scrollY > 40;
    const rest = restingWater(canvas.clientWidth / Math.max(1, canvas.clientHeight));
    const water = createWater(canvas, skip ? rest : { ...rest, flow: -6 }, { still });
    if (!water) area.classList.add("no-water");

    let settled = false;
    const finish = () => {
      settled = true;
      setPhase("open");
      markOpeningSeen();
    };
    let stopOpening = () => {};
    if (skip || !overlay.current || !logo.current) finish();
    else {
      stopOpening = playOpening({
        water,
        overlay: overlay.current,
        home: logo.current,
        onReveal: () => setPhase("arriving"),
        onDone: finish,
      });
    }

    const onResize = () => {
      if (water && settled) Object.assign(water.params, restingWater(water.aspect()));
    };
    window.addEventListener("resize", onResize);
    const stopTrail = water && !still ? trailRipples(area, water) : undefined;
    const film = overlay.current;
    const stopFilmTrail = water && film && !skip ? trailRipples(film, water) : undefined;
    return () => {
      stopOpening();
      stopTrail?.();
      stopFilmTrail?.();
      window.removeEventListener("resize", onResize);
      water?.destroy();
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
      <section className="hero" ref={hero}>
        <canvas className="water" ref={canvasRef} aria-hidden="true" />
        <div className="wrap hero-copy">
          <h1>
            <span className="line">
              <span>Where Creativity</span>
            </span>{" "}
            <span className="line">
              <span>Finds Its People.</span>
            </span>
          </h1>
          <p>
            Bringing businesses and exceptional creative talent together to turn ideas into
            meaningful visual experiences.
          </p>
          <div className="hero-actions">
            <ButtonLink to="/contact">Start a Project</ButtonLink>
            <ButtonLink tone="line" to="/network">
              Explore Our Creative Network
            </ButtonLink>
          </div>
        </div>
        <ul className="fan" aria-label="Our services">
          {services.map((item, i) => (
            <li key={item.id} style={{ "--i": i } as CSSProperties}>
              <button
                type="button"
                className={`fan-card tone-${item.id}`}
                aria-label={item.title}
                aria-haspopup="dialog"
                onClick={() => setService(item)}
              >
                <span>{item.title}</span>
                <Photo name={item.id} eager sizes="(max-width: 900px) 40vw, 24vw" />
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="intro">
        <div className="wrap intro-copy">
          <h2 className="display rv">Creativity, Connected.</h2>
          <p className="promise" data-progress style={{ "--n": words.length } as CSSProperties}>
            {words.map((word, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </p>
          <p className="intro-note rv">
            Great ideas deserve exceptional execution. AKSHAYA connects businesses with talented
            creative professionals to bring meaningful ideas to life.
          </p>
        </div>
        <div className="band" aria-hidden="true">
          <div>
            {[...services, ...services, ...services, ...services].map((item, i) => (
              <span key={i}>{item.title}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="block">
        <ul className="wrap doors">
          {doors.map((door, i) => (
            <li key={door.to} className="rv" style={{ "--d": `${i * 0.12}s` } as CSSProperties}>
              <Link to={door.to} className="door">
                <Photo name={door.photo} sizes="(max-width: 900px) 94vw, 32vw" />
                <span className="door-copy">
                  <strong>
                    {door.title}
                    <Arrow />
                  </strong>
                  <span>{door.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Invitation />

      <ServiceDialog
        service={service}
        onClose={() => setService(null)}
        onStart={(picked) => void navigate({ to: "/contact", search: { service: picked.id } })}
      />
    </Shell>
  );
}
