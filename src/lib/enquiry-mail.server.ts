import { createHash } from "node:crypto";

import type { Enquiry } from "./enquiry";

const DEFAULT_TO = "Akshaya.admininfo@gmail.com";
/** Resend's shared test sender. It only delivers to the Resend account's own address. */
const DEFAULT_FROM = "Akshaya Website <onboarding@resend.dev>";
const TIMEOUT = 10_000;

type Row = [label: string, value: string];
interface Section {
  title: string;
  rows?: Row[];
  text?: string;
}

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Removes invisible control characters, keeping line breaks and tabs. */
const clean = (value: string) =>
  // eslint-disable-next-line no-control-regex
  value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "");

export function composeEnquiry(enquiry: Enquiry) {
  const business = enquiry.role === "business";
  const show = (value: string) => clean(value) || "Not provided";

  const heading = business
    ? "AKSHAYA – NEW PROJECT ENQUIRY"
    : "AKSHAYA – NEW CREATIVE INTRODUCTION";
  const sections: Section[] = [
    {
      title: business ? "CUSTOMER INFORMATION" : "CREATIVE PROFESSIONAL",
      rows: [
        ["Name", show(enquiry.name)],
        ["Email", show(enquiry.email)],
        ["Phone", show(enquiry.phone)],
        ["Company", show(enquiry.company)],
        ["Location", show(enquiry.location)],
      ],
    },
    {
      title: business ? "PROJECT REQUIREMENTS" : "CREATIVE SERVICES",
      rows: [
        [
          business ? "Selected Services" : "Works in",
          enquiry.services.length ? enquiry.services.join("\n") : "None selected",
        ],
        ...(business
          ? ([
              ["Project Budget", show(enquiry.budget)],
              ["Expected Timeline", show(enquiry.timeline)],
            ] satisfies Row[])
          : []),
      ],
    },
    { title: business ? "PROJECT DESCRIPTION" : "ABOUT THEIR WORK", text: clean(enquiry.message) },
    {
      title: "ADDITIONAL INFORMATION",
      rows: [["Enquiry type", business ? "I have a project" : "I am a creative"]],
    },
  ];

  const text = [
    heading,
    ...sections.map(({ title, rows, text: body }) =>
      [
        title,
        ...(rows ?? []).map(([label, value]) => `${label}: ${value.replace(/\n/g, ", ")}`),
        ...(body ? [body] : []),
      ].join("\n"),
    ),
  ].join("\n\n");

  const lines = (value: string) => escape(value).replace(/\n/g, "<br>");
  const html = `<!doctype html>
<html lang="en"><body style="margin:0;padding:24px 12px;background:#e3f1fc;font-family:Arial,Helvetica,sans-serif;color:#202833">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff">
<tr><td style="padding:28px 32px;background:#075a9b;color:#ffffff;font-size:20px;font-weight:bold;line-height:1.4">${escape(heading)}</td></tr>
${sections
  .map(
    ({ title, rows, text: body }) => `<tr><td style="padding:26px 32px 0">
<h2 style="margin:0 0 10px;font-size:14px;color:#075a9b">${escape(title)}</h2>
${
  rows
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows
        .map(
          ([label, value]) =>
            `<tr><td width="150" valign="top" style="padding:7px 12px 7px 0;border-bottom:1px solid #e3e8ee;font-size:14px;color:#56616f">${escape(label)}</td><td valign="top" style="padding:7px 0;border-bottom:1px solid #e3e8ee;font-size:15px;line-height:1.5">${lines(value)}</td></tr>`,
        )
        .join("")}</table>`
    : `<p style="margin:0;font-size:15px;line-height:1.65">${lines(body ?? "")}</p>`
}
</td></tr>`,
  )
  .join("\n")}
<tr><td style="padding:26px 32px 30px;font-size:13px;color:#56616f">Reply to this email to answer ${escape(clean(enquiry.name))} directly.</td></tr>
</table></td></tr></table></body></html>`;

  return {
    subject: business
      ? "New Project Enquiry | Akshaya Creative Network"
      : "New Creative Introduction | Akshaya Creative Network",
    text,
    html,
  };
}

/** `sent` only when the provider has confirmed that it accepted the email. */
export async function sendEnquiry(enquiry: Enquiry): Promise<"sent" | "failed" | "unconfigured"> {
  const key = process.env["RESEND_API_KEY"];
  if (!key) {
    console.error("[enquiry] RESEND_API_KEY is not set, so enquiries cannot be sent. See README.");
    return "unconfigured";
  }

  const body = JSON.stringify({
    from: process.env["ENQUIRY_FROM"] || DEFAULT_FROM,
    to: [process.env["ENQUIRY_TO"] || DEFAULT_TO],
    reply_to: enquiry.email,
    ...composeEnquiry(enquiry),
  });
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        // The same brief sent again after a lost connection arrives only once.
        "Idempotency-Key": createHash("sha256").update(body).digest("hex"),
      },
      body,
      signal: AbortSignal.timeout(TIMEOUT),
    });
    const result = (await response.json().catch(() => null)) as {
      id?: string;
      name?: string;
      message?: string;
    } | null;
    if (response.ok && result?.id) return "sent";
    console.error(`[enquiry] Resend refused (${response.status})`, result?.name, result?.message);
  } catch (error) {
    console.error("[enquiry] Resend could not be reached", error);
  }
  return "failed";
}
