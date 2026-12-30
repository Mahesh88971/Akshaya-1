import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/akshaya/InnerPages";
import { pageHead, readContactSearch } from "@/components/akshaya/pages";

export const Route = createFileRoute("/contact")({
  validateSearch: readContactSearch,
  head: () =>
    pageHead(
      "Contact | Akshaya",
      "Tell us what you have in mind, or introduce yourself and your creative work.",
    ),
  component: Contact,
});

function Contact() {
  const search = Route.useSearch();
  // Arriving with a different choice starts the form afresh.
  return <ContactPage key={`${search.role}-${search.service}`} {...search} />;
}
