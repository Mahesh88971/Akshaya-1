import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type Ref } from "react";

import logo from "@/assets/brand/akshaya-logo.svg";
import { services } from "./content";
import { pages } from "./pages";
import { Arrow, ButtonLink } from "./parts";

/** Pages that open a small menu of their own. */
const menus: Record<string, "services" | "network"> = {
  "/services": "services",
  "/network": "network",
};

export function Header({ logoRef }: { logoRef?: Ref<HTMLImageElement> | undefined }) {
  const [panel, setPanel] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const timer = useRef(0);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menu && !panel) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (menu) toggle.current?.focus();
      setMenu(false);
      setPanel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, panel]);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", menu);
    const wide = window.matchMedia("(min-width: 1100px)");
    const onWide = () => wide.matches && setMenu(false);
    wide.addEventListener("change", onWide);
    return () => {
      wide.removeEventListener("change", onWide);
      document.documentElement.classList.remove("is-locked");
    };
  }, [menu]);

  // Clear over the picture at the top of a page; below it, away while reading on and
  // back, on the page's own colour, as soon as the visitor scrolls up.
  useEffect(() => {
    let before = window.scrollY;
    const read = () => {
      const y = window.scrollY;
      const el = bar.current;
      if (!el || Math.abs(y - before) < 4) return;
      const over = y < window.innerHeight * 0.5;
      el.dataset["state"] = over ? "film" : y < before ? "solid" : "away";
      before = y;
    };
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);

  // A short delay on leaving forgives a wandering pointer.
  const hold = (name: string | null) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPanel(name), name ? 60 : 180);
  };
  const shut = () => {
    window.clearTimeout(timer.current);
    setPanel(null);
    setMenu(false);
  };

  return (
    <header className={menu ? "header is-menu" : "header"} data-state="film" ref={bar}>
      <div className="header-bar">
        <Link to="/" className="header-logo" aria-label="Akshaya, home" onClick={shut}>
          <img ref={logoRef} src={logo} alt="Akshaya" width={832} height={822} />
        </Link>
        <nav className="nav" aria-label="Main">
          {pages.map((link) => {
            const name = menus[link.to] ?? null;
            const open = name !== null && panel === name;
            return (
              <div
                key={link.to}
                className="nav-item"
                onPointerEnter={(e) => e.pointerType === "mouse" && hold(name)}
                onPointerLeave={(e) => e.pointerType === "mouse" && hold(null)}
              >
                <Link
                  to={link.to}
                  activeOptions={{ exact: true, includeSearch: false }}
                  onClick={shut}
                >
                  {link.label}
                  <svg
                    className="nav-wave"
                    viewBox="0 0 80 8"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M1 4C14 0 26 8 40 4S66 0 79 4" pathLength={1} />
                  </svg>
                </Link>
                {name && (
                  <button
                    type="button"
                    className="nav-more"
                    aria-expanded={open}
                    aria-label={`${link.label} menu`}
                    onClick={() => {
                      window.clearTimeout(timer.current);
                      setPanel(open ? null : name);
                    }}
                  >
                    <svg viewBox="0 0 10 6" aria-hidden="true">
                      <path d="M1 1L5 5L9 1" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </button>
                )}
                {name === "services" && (
                  <div className={`panel panel-services${open ? " is-open" : ""}`} inert={!open}>
                    {services.map((service) => (
                      <Link key={service.id} to="/services" hash={service.id} onClick={shut}>
                        {service.title}
                        <Arrow />
                      </Link>
                    ))}
                  </div>
                )}
                {name === "network" && (
                  <div className={`panel panel-network${open ? " is-open" : ""}`} inert={!open}>
                    <Link to="/network" onClick={shut}>
                      <b>Find creative talent</b>
                      <span>See how ideas meet the right people.</span>
                    </Link>
                    <Link to="/contact" search={{ role: "creative" }} onClick={shut}>
                      <b>Become part of the network</b>
                      <span>Introduce yourself and your work.</span>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <div className="header-cta">
          <ButtonLink to="/contact">Start a Project</ButtonLink>
        </div>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={menu}
          aria-controls="menu"
          aria-label={menu ? "Close menu" : "Open menu"}
          onClick={() => setMenu(!menu)}
        >
          <svg viewBox="0 0 32 20" aria-hidden="true">
            <path d="M2 5C10 1 20 9 30 5" />
            <path d="M2 15C10 11 20 19 30 15" />
          </svg>
        </button>
      </div>
      <div id="menu" className={`menu${menu ? " is-open" : ""}`} inert={!menu}>
        <nav aria-label="Mobile">
          {pages.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: true, includeSearch: false }}
              onClick={shut}
              style={{ transitionDelay: `${menu ? 120 + i * 45 : 0}ms` }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <ButtonLink to="/contact" onClick={shut}>
          Start a Project
        </ButtonLink>
      </div>
    </header>
  );
}
