import { services, type ArtName } from "./content";

/** The pages of the site, in the order the navigation shows them. */
export const pages = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "Featured Work", to: "/featured-work" },
  { label: "Creative Network", to: "/network" },
  { label: "About", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
] as const;

/** What a link to the contact page can fill in ahead of the visitor. */
export interface ContactSearch {
  role?: "creative";
  service?: ArtName;
}

export function readContactSearch(search: Record<string, unknown>): ContactSearch {
  const service = services.find((item) => item.id === search["service"]);
  return {
    ...(search["role"] === "creative" && { role: "creative" }),
    ...(service && { service: service.id }),
  };
}

/** Title and sharing details for one page. */
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
