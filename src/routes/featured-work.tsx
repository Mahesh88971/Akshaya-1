import { createFileRoute } from "@tanstack/react-router";

import { WorkPage } from "@/components/akshaya/InnerPages";
import { pageHead } from "@/components/akshaya/pages";

export const Route = createFileRoute("/featured-work")({
  head: () =>
    pageHead(
      "Featured Work | Akshaya",
      "Explore selected projects, reels and designs created through Akshaya.",
    ),
  component: WorkPage,
});
