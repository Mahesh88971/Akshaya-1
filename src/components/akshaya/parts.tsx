import { Link, type LinkProps } from "@tanstack/react-router";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { contact } from "./content";
import { photos, type PhotoName } from "./photos";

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
    <Link {...link} className={`btn btn-${tone}`}>
      <span>{children}</span>
      <i className="btn-dot">
        <Arrow />
      </i>
    </Link>
  );
}

export function Button({
  tone = "solid",
  busy = false,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone; busy?: boolean; children: ReactNode }) {
  return (
    <button type="button" {...rest} className={`btn btn-${tone}`}>
      <span>{children}</span>
      <i className="btn-dot">{busy ? <b className="spinner" /> : <Arrow />}</i>
    </button>
  );
}

/** Appears once a WhatsApp number is set in content.ts. */
export function WhatsApp() {
  if (!contact.whatsapp) return null;
  return (
    <a
      className="text-link"
      href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
      target="_blank"
      rel="noreferrer"
    >
      Chat on WhatsApp
    </a>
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
