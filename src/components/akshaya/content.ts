import type { FilmName } from "./films";
import type { PhotoName } from "./photos";

/**
 * Contact details. Leave a value empty until it is confirmed: empty details are never
 * shown. Where enquiries are sent is a server setting instead; see .env.example.
 *
 * - `whatsapp`: number with country code, digits only. Shows the WhatsApp links.
 * - `social`: full addresses of the official profiles. Shown in the footer.
 */
export const contact = {
  email: "Akshaya.admininfo@gmail.com",
  phone: "",
  address: "",
  whatsapp: "",
  social: [{ label: "Instagram", url: "https://www.instagram.com/_akshaya.official_/" }],
};

export type ArtName = "shoot" | "video" | "edit" | "motion" | "brand" | "web";

export interface Service {
  id: ArtName;
  title: string;
  text: string;
  detail: string;
  includes: string[];
  /** The loop shown with it; see films.ts. */
  film: FilmName;
}

export const services: Service[] = [
  {
    id: "shoot",
    film: "set",
    title: "Advertisement Shoots",
    text: "Bring your brand story to life through compelling visual campaigns and professional advertisement shoots.",
    detail:
      "Tell us what you are launching and who should notice. We help you find the people to plan it, light it and shoot it.",
    includes: [
      "Concept and storyboard",
      "Direction and camera",
      "Lighting and styling",
      "Product and people",
    ],
  },
  {
    id: "video",
    film: "film",
    title: "Video Production",
    text: "Transform ideas into engaging visual stories through thoughtful production and creative execution.",
    detail:
      "Brand films, interviews, event stories and short-form video, shaped around what you want your audience to feel and do.",
    includes: [
      "Script and planning",
      "Filming on location",
      "Sound recording",
      "Production coordination",
    ],
  },
  {
    id: "edit",
    film: "cut",
    title: "Video Editing",
    text: "Give every frame its purpose with refined editing, storytelling and seamless visual flow.",
    detail:
      "Already have footage? An editor can find the story inside it, set the rhythm and prepare it for each place it will be seen.",
    includes: [
      "Story and structure",
      "Colour grading",
      "Sound and music",
      "Versions for each platform",
    ],
  },
  {
    id: "motion",
    film: "powder",
    title: "Animation & Motion Graphics",
    text: "Add movement, personality and clarity to your message through expressive animation.",
    detail:
      "When something is hard to film or hard to explain, animation can show it simply, in a style that belongs to your brand.",
    includes: [
      "Explainer animation",
      "Logo and title motion",
      "Character animation",
      "Social graphics",
    ],
  },
  {
    id: "brand",
    film: "draw",
    title: "Graphic Design & Branding",
    text: "Create a distinctive visual identity that communicates your brand with clarity and character.",
    detail:
      "From a first logo to a full identity system, work with designers who make every piece feel like it came from the same place.",
    includes: ["Logo and identity", "Brand guidelines", "Print and packaging", "Campaign design"],
  },
  {
    id: "web",
    film: "wire",
    title: "Web Development",
    text: "Build meaningful digital experiences that connect your brand with the people who matter.",
    detail:
      "Websites designed around your visitors and built to be quick, clear and comfortable on every screen.",
    includes: ["Interface design", "Website development", "Online stores", "Care and updates"],
  },
];

export const steps: { word: string; photo?: PhotoName; title: string; text: string }[] = [
  {
    word: "Discover",
    photo: "plan",
    title: "Share Your Vision",
    text: "Tell us what you want to create, your objectives and the vision behind your project.",
  },
  {
    word: "Connect",
    photo: "team",
    title: "Connect With Creative Talent",
    text: "We help connect your requirements with suitable creative professionals.",
  },
  {
    word: "Create",
    title: "Bring Your Idea to Life",
    text: "Move from concept to execution through creative collaboration and quality-focused work.",
  },
];

/** `craft` is the index in `crafts` that each opportunity flows to. */
export const opportunities = [
  { text: "A product ready for its close-up", craft: 2 },
  { text: "A story waiting to be filmed", craft: 0 },
  { text: "Hours of footage, one great cut", craft: 4 },
  { text: "An idea that needs to move", craft: 1 },
  { text: "A new brand without a face", craft: 5 },
  { text: "A business ready to go online", craft: 3 },
];

export const crafts = [
  "Directors & filmmakers",
  "Animators",
  "Photographers",
  "Web developers",
  "Editors",
  "Designers",
];

/** The crafts in the network, each with the skills it brings. */
export const talent: { craft: string; skills: string[]; photo: PhotoName }[] = [
  {
    craft: "Directors & filmmakers",
    skills: ["Brand films", "Interviews", "Event stories", "Sound recording"],
    photo: "video",
  },
  {
    craft: "Photographers",
    skills: ["Campaign shoots", "Lighting", "Styling", "Product and people"],
    photo: "shoot",
  },
  {
    craft: "Editors",
    skills: ["Story and structure", "Colour grading", "Sound and music"],
    photo: "edit",
  },
  {
    craft: "Animators",
    skills: ["Explainer animation", "Logo and title motion", "Characters"],
    photo: "motion",
  },
  {
    craft: "Designers",
    skills: ["Logo and identity", "Brand guidelines", "Print and packaging"],
    photo: "sketch",
  },
  {
    craft: "Web developers",
    skills: ["Interface design", "Website development", "Online stores"],
    photo: "web",
  },
];

/**
 * Featured work. These are stand-ins using stock photographs, and the page labels each one
 * "Sample". Replace them with real Akshaya projects and remove `sample` before launch.
 */
export const works: ({ kind: "Project" | "Reel" | "Design"; title: string; sample?: boolean } & (
  { film: FilmName } | { photo: PhotoName }
))[] = [
  { kind: "Reel", title: "Sunset story", film: "film", sample: true },
  { kind: "Project", title: "Studio product shoot", photo: "set", sample: true },
  { kind: "Design", title: "Colour identity", photo: "brand", sample: true },
  { kind: "Project", title: "Product still life", photo: "desk", sample: true },
  { kind: "Design", title: "Website wireframes", film: "wire", sample: true },
  { kind: "Reel", title: "Colour in motion", film: "powder", sample: true },
];

/** Drawn from the site's own words. Please confirm before launch. */
export const story = [
  {
    title: "Our mission",
    text: "To connect businesses with talented creative professionals, and bring meaningful ideas to life.",
  },
  {
    title: "Our vision",
    text: "Limitless vision, infinite growth: a place where every idea can find the people it needs.",
  },
  {
    title: "Our values",
    text: "Collaboration at every step, care in every detail, and room for creative people to grow.",
  },
];

/** `photo` follows the pointer over the list on a computer. */
export const reasons: { title: string; text: string; photo: PhotoName }[] = [
  {
    title: "Access to creative professionals",
    photo: "camera",
    text: "Meet people who practise their craft every day, across film, design, animation and web.",
  },
  {
    title: "Multiple creative services",
    photo: "desk",
    text: "Shoot, edit, design and build through one network, so your work stays connected.",
  },
  {
    title: "Local talent connections",
    photo: "team",
    text: "Work with people near you, who can be on location and understand your audience.",
  },
  {
    title: "Simplified project discovery",
    photo: "plan",
    text: "One clear brief is all it takes to begin. No long searches, no guesswork.",
  },
  {
    title: "Creative collaboration",
    photo: "table",
    text: "Ideas get better in good company. Stay close to the people making your work.",
  },
  {
    title: "Quality-focused execution",
    photo: "shoot",
    text: "Care in the details, from the first conversation to the final file.",
  },
];

export const questions = [
  {
    title: "For businesses",
    items: [
      {
        question: "What does AKSHAYA do?",
        answer:
          "AKSHAYA is a creative network. We connect businesses with creative professionals for advertisement shoots, video production, video editing, animation, graphic design, branding and web development.",
      },
      {
        question: "How do I start a project?",
        answer:
          "Open the contact page and tell us what you want to create, who it is for and what you hope it will achieve. A few lines are enough to begin.",
      },
      {
        question: "Do I need a finished brief?",
        answer:
          "No. An idea is enough. If some details are still open, say so, and they can be worked out in conversation.",
      },
      {
        question: "Can one project include several services?",
        answer:
          "Yes. A campaign may need a shoot, an edit and a set of graphics. Choose every service you are interested in when you write to us.",
      },
      {
        question: "How much does a project cost?",
        answer:
          "It depends on what you need, how much of it there is and when you need it. Share those details with us so the cost can be discussed before any work begins.",
      },
      {
        question: "How long will it take?",
        answer:
          "Every project has its own pace. If you have a date in mind, include it in your message so it can shape the plan from the start.",
      },
    ],
  },
  {
    title: "For creatives",
    items: [
      {
        question: "Who can join the network?",
        answer:
          "Creative professionals in film, photography, editing, animation, design and web development who are ready to create, contribute and grow.",
      },
      {
        question: "How do I become part of it?",
        answer:
          "Choose “I am a creative” on the contact page, then tell us about your craft, your experience and the kind of work you want to do more of.",
      },
      {
        question: "What should I share about my work?",
        answer:
          "A short introduction and a link to a few pieces you are proud of. Quality matters more than quantity.",
      },
    ],
  },
];
