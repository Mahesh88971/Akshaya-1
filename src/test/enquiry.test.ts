import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { services } from "@/components/akshaya/content";
import {
  createEnquiryMailto,
  DEFAULT_ENQUIRY_TO,
  enquirySchema,
  serviceOptions,
  TRAP,
} from "@/lib/enquiry";
import { handleEnquiry } from "@/lib/enquiry-endpoint.server";

const brief = {
  role: "business",
  name: "Test <b>Person</b>",
  email: "person@example.com",
  phone: "+91 98765 43210",
  company: "Example & Co",
  location: "Vijayawada",
  services: [...serviceOptions],
  budget: "50,000",
  timeline: "Two months",
  message: "First line\n<script>alert(1)</script>",
};

let visitor = 0;
const post = (body: unknown, headers: Record<string, string> = {}) =>
  handleEnquiry(
    new Request("http://localhost/api/enquiry", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: "http://localhost",
        "x-real-ip": `10.0.0.${++visitor}`,
        ...headers,
      },
      body: JSON.stringify(body),
    }),
  );

const provider = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubGlobal("fetch", provider);
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.stubEnv("ENQUIRY_TO", "");
  vi.spyOn(console, "error").mockImplementation(() => {});
  provider.mockReset().mockImplementation(async () => Response.json({ id: "email-1" }));
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/enquiry", () => {
  it("offers every service on the site", () => {
    for (const service of services) expect(serviceOptions).toContain(service.title);
  });

  describe("enquiry email draft", () => {
    it("includes the validated brief in an email draft to the configured default recipient", () => {
      const url = new URL(createEnquiryMailto(enquirySchema.parse(brief)));
      const body = url.searchParams.get("body");

      expect(url.protocol).toBe("mailto:");
      expect(url.pathname).toBe(DEFAULT_ENQUIRY_TO);
      expect(url.searchParams.get("subject")).toBe(
        "New Project Enquiry | Akshaya Creative Network",
      );
      expect(body).toContain(brief.name);
      expect(body).toContain(brief.email);
      expect(body).toContain(brief.services.join(", "));
      expect(body).toContain(brief.message);
      expect(body).toContain(brief.budget);
    });
  });

  it("emails every field to the admin, with the customer as reply-to", async () => {
    const response = await post(brief);
    expect(response.status).toBe(200);
    const [url, init] = provider.mock.calls[0]!;
    expect(url).toBe("https://api.resend.com/emails");
    const mail = JSON.parse(String(init?.body));
    expect(mail.to).toEqual(["Akshaya.admininfo@gmail.com"]);
    expect(mail.reply_to).toBe(brief.email);
    expect(mail.subject).toBe("New Project Enquiry | Akshaya Creative Network");
    for (const value of [
      ...brief.services,
      brief.name,
      brief.phone,
      brief.company,
      brief.location,
      brief.budget,
      brief.timeline,
      brief.message,
    ])
      expect(mail.text).toContain(value);
    expect(mail.html).not.toContain("<script>");
    expect(mail.html).toContain("&lt;script&gt;");
  });

  it("does not claim success when the provider refuses, is unreachable or is not set up", async () => {
    provider.mockImplementationOnce(async () => Response.json({ message: "no" }, { status: 403 }));
    expect((await post(brief)).status).toBe(502);
    provider.mockRejectedValueOnce(new Error("offline"));
    expect((await post(brief)).status).toBe(502);
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await post(brief)).status).toBe(503);
  });

  it("checks the fields itself", async () => {
    const response = await post({ ...brief, email: "nope", phone: "12", services: [], name: " " });
    expect(response.status).toBe(400);
    expect(Object.keys((await response.json()).fields).sort()).toEqual([
      "email",
      "name",
      "phone",
      "services",
    ]);
    expect(provider).not.toHaveBeenCalled();
  });

  it("asks a business for at least one service", async () => {
    const { fields } = await (await post({ ...brief, services: [] })).json();
    expect(fields.services).toBeTruthy();
    expect((await post({ ...brief, role: "creative", services: [] })).status).toBe(200);
  });

  it("turns away other sites, automated senders and floods", async () => {
    expect((await post(brief, { origin: "https://elsewhere.example" })).status).toBe(403);
    expect((await post({ ...brief, [TRAP]: "spam" })).status).toBe(400);
    const from = { "x-real-ip": "10.9.9.9" };
    for (let i = 0; i < 5; i++) expect((await post(brief, from)).status).toBe(200);
    expect((await post(brief, from)).status).toBe(429);
  });
});
