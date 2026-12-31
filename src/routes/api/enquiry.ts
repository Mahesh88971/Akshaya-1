import { createFileRoute } from "@tanstack/react-router";

import { handleEnquiry } from "@/lib/enquiry-endpoint.server";

export const Route = createFileRoute("/api/enquiry")({
  server: {
    handlers: {
      POST: ({ request }) => handleEnquiry(request),
    },
  },
});
