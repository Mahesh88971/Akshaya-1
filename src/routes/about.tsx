import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/akshaya/InnerPages";
import { pageHead } from "@/components/akshaya/pages";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About | Akshaya",
      "Why businesses and creative professionals come together through Akshaya.",
    ),
  component: AboutPage,
});
