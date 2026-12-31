import type { ReactNode } from "react";

import { Loop } from "./Loop";
import type { FilmName } from "./films";
import { Photo } from "./parts";
import type { PhotoName } from "./photos";

type Picture = { film: FilmName } | { photo: PhotoName };

const show = (picture: Picture) =>
  "film" in picture ? (
    <Loop name={picture.film} />
  ) : (
    <Photo name={picture.photo} eager sizes="100vw" />
  );

/** The opening of every inner page: a large title over a full-width picture. */
export function Stage({
  title,
  picture,
  children,
}: {
  title: ReactNode;
  picture: Picture;
  children: ReactNode;
}) {
  return (
    <section className="stage">
      <div className="frame on-film">
        {show(picture)}
        <div className="stage-copy">
          <h1 className="display">{title}</h1>
          <div>{children}</div>
        </div>
      </div>
    </section>
  );
}

/** A form standing on film, with the invitation beside it. */
export function FormStage({
  words,
  picture,
  children,
}: {
  words: ReactNode;
  picture: Picture;
  children: ReactNode;
}) {
  return (
    <section className="form-stage">
      <div className="frame on-film">
        {show(picture)}
        <div className="form-words">{words}</div>
      </div>
      <div className="contact-card rv">{children}</div>
    </section>
  );
}
