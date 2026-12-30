import { createFileRoute } from "@tanstack/react-router";

import { HowPage } from "@/components/akshaya/InnerPages";
import { pageHead } from "@/components/akshaya/pages";

export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead(
      "How It Works | Akshaya",
      "Share your vision, connect with creative talent and bring your idea to life. Three steps from idea to execution.",
    ),
  component: HowPage,
});
