/**
 * Contact details. Leave a value empty until it is confirmed: empty details are
 * never shown, and the enquiry form tells visitors honestly when it cannot send.
 *
 * - `endpoint`: URL that accepts a JSON POST of the enquiry (preferred).
 * - `email`: used in the footer, and as a fallback that opens the visitor's mail app.
 */
export const contact = {
  endpoint: "",
  email: "",
  phone: "",
  address: "",
};

export type ArtName = "shoot" | "video" | "edit" | "motion" | "brand" | "web";

export interface Service {
  id: ArtName;
  title: string;
  text: string;
  detail: string;
  includes: string[];
}

export const services: Service[] = [
  {
    id: "shoot",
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
    title: "Graphic Design & Branding",
    text: "Create a distinctive visual identity that communicates your brand with clarity and character.",
    detail:
      "From a first logo to a full identity system, work with designers who make every piece feel like it came from the same place.",
    includes: ["Logo and identity", "Brand guidelines", "Print and packaging", "Campaign design"],
  },
  {
    id: "web",
    title: "Web Development",
    text: "Build meaningful digital experiences that connect your brand with the people who matter.",
    detail:
      "Websites designed around your visitors and built to be quick, clear and comfortable on every screen.",
    includes: ["Interface design", "Website development", "Online stores", "Care and updates"],
  },
];

export const steps = [
  {
    label: "Step 01",
    title: "Share Your Vision",
    text: "Tell us what you want to create, your objectives and the vision behind your project.",
  },
  {
    label: "Step 02",
    title: "Connect With Creative Talent",
    text: "We help connect your requirements with suitable creative professionals.",
  },
  {
    label: "Step 03",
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

export const reasons = [
  {
    title: "Access to creative professionals",
    text: "Meet people who practise their craft every day, across film, design, animation and web.",
  },
  {
    title: "Multiple creative services",
    text: "Shoot, edit, design and build through one network, so your work stays connected.",
  },
  {
    title: "Local talent connections",
    text: "Work with people near you, who can be on location and understand your audience.",
  },
  {
    title: "Simplified project discovery",
    text: "One clear brief is all it takes to begin. No long searches, no guesswork.",
  },
  {
    title: "Creative collaboration",
    text: "Ideas get better in good company. Stay close to the people making your work.",
  },
  {
    title: "Quality-focused execution",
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
