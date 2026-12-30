import { createFileRoute } from "@tanstack/react-router";

import { Home } from "@/components/akshaya/Home";
import { pageHead } from "@/components/akshaya/pages";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Akshaya | Where Creativity Finds Its People",
      "Akshaya connects businesses with creative professionals for advertisement shoots, video, animation, design, branding and web development.",
    ),
  component: Home,
});
