import { createFileRoute } from "@tanstack/react-router";

import { FaqPage } from "@/components/akshaya/InnerPages";
import { pageHead } from "@/components/akshaya/pages";

export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead(
      "FAQ | Akshaya",
      "Answers to common questions about starting a project with Akshaya or joining the creative network.",
    ),
  component: FaqPage,
});
