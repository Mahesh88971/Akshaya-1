/*
 * The moving pictures of the site. Free-licence stock footage; sources are listed in
 * src/assets/videos/reel/CREDITS.md. To use your own, replace the files under the same
 * names. If the showreel is cut differently, update the start times in `reel.chapters`.
 */
import cut from "@/assets/videos/reel/cut.mp4";
import cutStill from "@/assets/videos/reel/cut.jpg";
import dance from "@/assets/videos/reel/dance.mp4";
import danceStill from "@/assets/videos/reel/dance.jpg";
import draw from "@/assets/videos/reel/draw.mp4";
import drawStill from "@/assets/videos/reel/draw.jpg";
import film from "@/assets/videos/reel/film.mp4";
import filmStill from "@/assets/videos/reel/film.jpg";
import powder from "@/assets/videos/reel/powder.mp4";
import powderStill from "@/assets/videos/reel/powder.jpg";
import set from "@/assets/videos/reel/set.mp4";
import setStill from "@/assets/videos/reel/set.jpg";
import wire from "@/assets/videos/reel/wire.mp4";
import wireStill from "@/assets/videos/reel/wire.jpg";
import reelTall from "@/assets/videos/reel/reel-tall.mp4";
import reelTallStill from "@/assets/videos/reel/reel-tall.jpg";
import reelWide from "@/assets/videos/reel/reel.mp4";
import reelWideStill from "@/assets/videos/reel/reel.jpg";

/** Short silent loops, 16:9. `focus` is what to keep in view on upright screens. */
export const films = {
  set: {
    src: set,
    still: setStill,
    focus: "78% 50%",
    alt: "A photographer shooting a pink handbag on a yellow studio backdrop",
  },
  film: {
    src: film,
    still: filmStill,
    focus: "66% 50%",
    alt: "A woman filming with a vintage cine camera under a tree at sunset",
  },
  cut: {
    src: cut,
    still: cutStill,
    focus: "19% 50%",
    alt: "Frames of film snapping into place on either side of a playhead",
  },
  powder: {
    src: powder,
    still: powderStill,
    focus: "58% 50%",
    alt: "Blue and pink powder leaping in slow motion",
  },
  draw: {
    src: draw,
    still: drawStill,
    focus: "46% 50%",
    alt: "A hand drawing a bold blue pattern on a tablet",
  },
  wire: {
    src: wire,
    still: wireStill,
    focus: "34% 50%",
    alt: "Designers sketching a website layout at a desk",
  },
  dance: {
    src: dance,
    still: danceStill,
    focus: "46% 50%",
    alt: "A dancer in a mustard top spinning in a studio",
  },
};

export type FilmName = keyof typeof films;

/** The showreel at the top of the home page. */
export const reel = {
  wide: { src: reelWide, still: reelWideStill },
  /** For upright screens. */
  tall: { src: reelTall, still: reelTallStill },
  /** Seconds at which each service comes on, in the order of `services` in content.ts. */
  chapters: [0, 5.42, 10.92, 13.13, 15.76, 18.39],
  length: 21.02,
};
