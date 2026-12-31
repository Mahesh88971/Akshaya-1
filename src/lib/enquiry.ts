import { z } from "zod";

/** The enquiry as the form sends it. The browser and the server check it with the same rules. */

export const serviceOptions = [
  "Advertisement Shoots",
  "Video Production",
  "Video Editing",
  "Animation & Motion Graphics",
  "Graphic Design & Branding",
  "Web Development",
  "Something else",
] as const;

const optional = (max: number) => z.string().trim().max(max, "Please shorten this a little.");

export const enquirySchema = z
  .object({
    role: z.enum(["business", "creative"]),
    name: z.string().trim().min(1, "Please tell us your name.").max(120, "Please shorten this."),
    email: z
      .string()
      .trim()
      .max(254, "Please enter an email address we can reply to.")
      .email("Please enter an email address we can reply to."),
    phone: optional(40).refine(
      (value) =>
        !value || (/^\+?[\d\s().-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""))),
      "Please enter a phone number with 7 to 15 digits, or leave this empty.",
    ),
    company: optional(160),
    location: optional(160),
    services: z.array(z.enum(serviceOptions)).max(serviceOptions.length),
    budget: optional(120),
    timeline: optional(120),
    message: z
      .string()
      .trim()
      .min(1, "A sentence or two is enough.")
      .max(5000, "Please keep this under 5,000 characters."),
  })
  .refine((value) => value.role === "creative" || value.services.length > 0, {
    path: ["services"],
    message: "Please choose at least one service.",
  });

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const DEFAULT_ENQUIRY_TO = "Akshaya.admininfo@gmail.com";

export function createEnquiryMailto(enquiry: Enquiry): string {
  const business = enquiry.role === "business";
  const subject = business
    ? "New Project Enquiry | Akshaya Creative Network"
    : "New Creative Introduction | Akshaya Creative Network";
  const body = [
    business ? "AKSHAYA – NEW PROJECT ENQUIRY" : "AKSHAYA – NEW CREATIVE INTRODUCTION",
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || "Not provided"}`,
    `Company: ${enquiry.company || "Not provided"}`,
    `Location: ${enquiry.location || "Not provided"}`,
    `${business ? "Selected services" : "Creative services"}: ${enquiry.services.join(", ") || "None selected"}`,
    ...(business
      ? [
          `Project budget: ${enquiry.budget || "Not provided"}`,
          `Expected timeline: ${enquiry.timeline || "Not provided"}`,
        ]
      : []),
    "",
    business ? "PROJECT DESCRIPTION" : "ABOUT THEIR WORK",
    enquiry.message,
  ].join("\n");
  const params = new URLSearchParams({ subject, body });
  return `mailto:${DEFAULT_ENQUIRY_TO}?${params.toString()}`;
}

/** The hidden field that only automated senders fill in. */
export const TRAP = "referral_note";

/** The first problem found with each field. */
export function enquiryErrors(error: z.ZodError): EnquiryErrors {
  const found: EnquiryErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as EnquiryField | undefined;
    if (field) found[field] ??= issue.message;
  }
  return found;
}
