/*
 * Free-licence stock photographs; sources are listed in src/assets/photos/CREDITS.md.
 * To use your own, replace the files under the same names and update the text here.
 */
import shoot from "@/assets/photos/shoot.jpg";
import shootSmall from "@/assets/photos/shoot-small.jpg";
import video from "@/assets/photos/video.jpg";
import videoSmall from "@/assets/photos/video-small.jpg";
import edit from "@/assets/photos/edit.jpg";
import editSmall from "@/assets/photos/edit-small.jpg";
import motion from "@/assets/photos/motion.jpg";
import motionSmall from "@/assets/photos/motion-small.jpg";
import brand from "@/assets/photos/brand.jpg";
import brandSmall from "@/assets/photos/brand-small.jpg";
import web from "@/assets/photos/web.jpg";
import webSmall from "@/assets/photos/web-small.jpg";
import team from "@/assets/photos/team.jpg";
import teamSmall from "@/assets/photos/team-small.jpg";
import plan from "@/assets/photos/plan.jpg";
import planSmall from "@/assets/photos/plan-small.jpg";
import camera from "@/assets/photos/camera.jpg";
import cameraSmall from "@/assets/photos/camera-small.jpg";
import sketch from "@/assets/photos/sketch.jpg";
import sketchSmall from "@/assets/photos/sketch-small.jpg";
import code from "@/assets/photos/code.jpg";
import codeSmall from "@/assets/photos/code-small.jpg";
import desk from "@/assets/photos/desk.jpg";
import deskSmall from "@/assets/photos/desk-small.jpg";
import set from "@/assets/photos/set.jpg";
import setSmall from "@/assets/photos/set-small.jpg";
import table from "@/assets/photos/table.jpg";
import tableSmall from "@/assets/photos/table-small.jpg";

export const photos = {
  shoot: {
    src: shoot,
    small: shootSmall,
    width: 1500,
    height: 1028,
    focus: "50% 30%",
    alt: "A photographer raising a camera to take a picture",
  },
  video: {
    src: video,
    small: videoSmall,
    width: 1500,
    height: 1000,
    focus: "55% 40%",
    alt: "A camera operator filming outdoors with a professional video camera",
  },
  edit: {
    src: edit,
    small: editSmall,
    width: 1500,
    height: 1000,
    focus: "38% 50%",
    alt: "A mountain scene on a screen above a lamplit desk",
  },
  motion: {
    src: motion,
    small: motionSmall,
    width: 1500,
    height: 1001,
    focus: "60% 50%",
    alt: "An artist drawing characters by hand on paper",
  },
  brand: {
    src: brand,
    small: brandSmall,
    width: 1176,
    height: 1765,
    focus: "50% 25%",
    alt: "A sheet of blue and green colour swatches",
  },
  web: {
    src: web,
    small: webSmall,
    width: 1500,
    height: 1002,
    focus: "50% 50%",
    alt: "A developer in a blue hoodie writing code at a large screen",
  },
  team: {
    src: team,
    small: teamSmall,
    width: 1500,
    height: 843,
    focus: "50% 40%",
    alt: "Two friends in hats laughing together outdoors",
  },
  plan: {
    src: plan,
    small: planSmall,
    width: 1500,
    height: 1000,
    focus: "50% 50%",
    alt: "A hand sketching a website layout in a notebook beside a cup of coffee",
  },
  camera: {
    src: camera,
    small: cameraSmall,
    width: 1500,
    height: 1001,
    focus: "55% 60%",
    alt: "A photographer taking a picture among tall glass buildings",
  },
  sketch: {
    src: sketch,
    small: sketchSmall,
    width: 1500,
    height: 994,
    focus: "75% 50%",
    alt: "A hand drawing on brown paper with coloured markers nearby",
  },
  code: {
    src: code,
    small: codeSmall,
    width: 1500,
    height: 1087,
    focus: "40% 50%",
    alt: "Hands typing on a laptop at a light wooden desk",
  },
  desk: {
    src: desk,
    small: deskSmall,
    width: 1500,
    height: 1000,
    focus: "35% 50%",
    alt: "A film camera resting on an orange notebook on a white desk",
  },
  set: {
    src: set,
    small: setSmall,
    width: 1600,
    height: 900,
    focus: "72% 50%",
    alt: "A photographer shooting a pink handbag on a yellow studio backdrop",
  },
  table: {
    src: table,
    small: tableSmall,
    width: 1280,
    height: 720,
    focus: "50% 50%",
    alt: "People planning a design together around a table",
  },
};

export type PhotoName = keyof typeof photos;
