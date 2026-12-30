import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/akshaya/InnerPages";
import { pageHead } from "@/components/akshaya/pages";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Services | Akshaya",
      "Advertisement shoots, video production, video editing, animation, graphic design, branding and web development from one creative network.",
    ),
  component: ServicesPage,
});
