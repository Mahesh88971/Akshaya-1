import { createFileRoute } from "@tanstack/react-router";

import { NetworkPage } from "@/components/akshaya/InnerPages";
import { pageHead } from "@/components/akshaya/pages";

export const Route = createFileRoute("/network")({
  head: () =>
    pageHead(
      "Creative Network | Akshaya",
      "A creative community built around ideas, skills and collaboration. See how ideas meet the right people, or join the network.",
    ),
  component: NetworkPage,
});
