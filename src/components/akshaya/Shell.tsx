import { Link } from "@tanstack/react-router";
import { Instagram, Mail } from "lucide-react";
import { useEffect, useLayoutEffect, useState, type ReactNode, type Ref } from "react";

import logoFull from "@/assets/brand/akshaya-logo-tagline.svg";
import { Header } from "./Header";
import { contact, services } from "./content";
import { chooseMotion, prefersStill } from "./motion";
import { pages } from "./pages";
import { ButtonLink, WhatsApp } from "./parts";
import { followTouch } from "./touch";

export const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Reveals `.rv` blocks, opens `.opens` pictures, and feeds scroll position to `[data-progress]` as --p. */
function useScrollMotion() {
  useEffect(() => {
    document.documentElement.classList.add("has-motion");
    const sight = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          sight.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".rv, .opens, .opens-wide").forEach((el) => sight.observe(el));

    const tracked = [...document.querySelectorAll<HTMLElement | SVGElement>("[data-progress]")];
    let queued = 0;
    const measure = () => {
      queued = 0;
      const view = window.innerHeight;
      const boxes = tracked.map((el) => el.getBoundingClientRect());
      boxes.forEach((box, i) => {
        const p = (view * 0.85 - box.top) / (box.height + view * 0.3);
        tracked[i]?.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
      });
    };
    const onScroll = () => {
      queued ||= requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(queued);
      sight.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}

interface Props {
  children: ReactNode;
  /** Used by the home page while its opening film plays. */
  phase?: "opening" | "arriving" | "open";
  logoRef?: Ref<HTMLImageElement>;
  overlay?: ReactNode;
}

/** What every page shares: navigation, footer, and the motion that follows scrolling. */
export function Shell({ children, phase = "open", logoRef, overlay }: Props) {
  const [quiet, setQuiet] = useState(false);

  useBrowserLayoutEffect(() => {
    const still = prefersStill();
    document.documentElement.classList.toggle("is-still", still);
    setQuiet(still);
  }, []);
  useScrollMotion();
  useEffect(() => (prefersStill() ? undefined : followTouch()), []);

  return (
    <div className="site" data-phase={phase}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header logoRef={logoRef} />
      {overlay}
      <main id="main">{children}</main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <img
            src={logoFull}
            alt="Akshaya. Limitless Vision. Infinite Growth."
            width={832}
            height={879}
            loading="lazy"
          />
          <nav aria-label="Footer">
            {pages.map((page) => (
              <Link key={page.to} to={page.to}>
                {page.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Services">
            {services.map((service) => (
              <Link key={service.id} to="/services" hash={service.id}>
                {service.title}
              </Link>
            ))}
          </nav>
          <div className="footer-contact">
            {contact.email && (
              <a
                className="footer-icon-link"
                href={`mailto:${contact.email}`}
                aria-label={`Email ${contact.email}`}
                title={contact.email}
              >
                <Mail aria-hidden="true" />
              </a>
            )}
            {contact.phone && (
              <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a>
            )}
            {contact.address && <address>{contact.address}</address>}
            <WhatsApp />
            {contact.social.map(({ label, url }) => (
              <a
                key={url}
                className="footer-icon-link"
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
              >
                <Instagram aria-hidden="true" />
              </a>
            ))}
            <ButtonLink to="/contact">Get a Quote</ButtonLink>
          </div>
        </div>
        <div className="wrap footer-base">
          <span>© {new Date().getFullYear()} Akshaya. All rights reserved.</span>
          <button type="button" onClick={() => chooseMotion(quiet)}>
            {quiet ? "Turn motion on" : "Turn motion off"}
          </button>
        </div>
      </footer>
    </div>
  );
}
