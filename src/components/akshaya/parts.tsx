import { Link, type LinkProps } from "@tanstack/react-router";
import type { ButtonHTMLAttributes, PointerEvent, ReactNode } from "react";

import { photos, type PhotoName } from "./photos";

/** Places the ripple that fills a button where the pointer entered it. */
function markEntry(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
}

type Tone = "solid" | "line";

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 12" aria-hidden="true">
      <path d="M0 6H22M17 1L22 6L17 11" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ButtonLink({
  tone = "solid",
  children,
  ...link
}: Omit<LinkProps, "children"> & { tone?: Tone; children: ReactNode; onClick?: () => void }) {
  return (
    <Link {...link} className={`btn btn-${tone}`} onPointerEnter={markEntry}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}

export function Button({
  tone = "solid",
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone; children: ReactNode }) {
  return (
    <button type="button" {...rest} className={`btn btn-${tone}`} onPointerEnter={markEntry}>
      <span>{children}</span>
      <Arrow />
    </button>
  );
}

/** A photograph that fills its frame, keeping the subject in view. */
export function Photo({
  name,
  className,
  eager,
  sizes = "(max-width: 900px) 94vw, 55vw",
}: {
  name: PhotoName;
  className?: string;
  eager?: boolean;
  sizes?: string;
}) {
  const photo = photos[name];
  return (
    <img
      className={className ? `photo ${className}` : "photo"}
      src={photo.src}
      srcSet={`${photo.small} 760w, ${photo.src} ${photo.width}w`}
      sizes={sizes}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={{ objectPosition: photo.focus }}
    />
  );
}

const plume = ["#f2a000", "#d62d78", "#6bae45", "#bfdcf2", "#6bae45", "#d62d78", "#f2a000"];

/** A bloom of feathers, after the peacock's tail. */
function Plume() {
  return (
    <svg viewBox="-22 14 364 216" aria-hidden="true">
      {plume.map((colour, i) => (
        <g key={i} transform={`rotate(${(i - 3) * 25} 160 210)`}>
          <path d="M160 210C118 150 128 70 160 34C192 70 202 150 160 210Z" fill={colour} />
          <circle cx="160" cy="84" r="13" fill="#053a66" />
          <circle cx="160" cy="84" r="5" fill="#ffdf9e" />
          <path d="M160 100V206" stroke="#053a66" strokeWidth="2" opacity=".45" />
        </g>
      ))}
    </svg>
  );
}

/** One picture for each step: an idea takes shape, two paths join, the work blooms. */
export function StepArt({ step }: { step: number }) {
  if (step === 2) {
    return (
      <svg viewBox="0 0 320 230" aria-hidden="true">
        <Plume />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 230" aria-hidden="true" fill="none" strokeLinecap="round">
      {step === 0 ? (
        <>
          <path
            d="M70 34H214A44 44 0 0 1 258 78V122A44 44 0 0 1 214 166H128L84 204V166H70A44 44 0 0 1 26 122V78A44 44 0 0 1 70 34Z"
            fill="#075a9b"
          />
          <path
            d="M62 116C84 60 112 60 124 98S158 140 176 98S208 66 222 88"
            stroke="#fff"
            strokeWidth="9"
          />
          <circle cx="222" cy="88" r="11" fill="#f2a000" />
          <circle cx="272" cy="176" r="24" fill="#d62d78" />
          <circle cx="292" cy="38" r="10" fill="#fff" />
        </>
      ) : (
        <>
          <circle cx="118" cy="116" r="66" stroke="#075a9b" strokeWidth="30" />
          <circle cx="202" cy="116" r="66" stroke="#d62d78" strokeWidth="30" />
          <path
            d="M152 59.500A66 66 0 0 1 184 116"
            stroke="#075a9b"
            strokeWidth="30"
            strokeLinecap="butt"
          />
          <circle cx="118" cy="116" r="17" fill="#f2a000" />
          <circle cx="202" cy="116" r="17" fill="#6bae45" />
        </>
      )}
    </svg>
  );
}
