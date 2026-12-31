import { enquiryErrors, enquirySchema, TRAP } from "./enquiry";
import { sendEnquiry } from "./enquiry-mail.server";

const MAX_BODY = 40_000;
const WINDOW = 10 * 60_000;
const MAX_PER_WINDOW = 5;

/*
 * Counted in memory, so each server instance keeps its own tally and forgets it on restart.
 * That stops simple floods; for a hard limit add a rule in the host's firewall.
 */
const visits = new Map<string, number[]>();

function tooMany(address: string, now = Date.now()): boolean {
  if (visits.size > 5000) {
    for (const [key, times] of visits) if (times.every((t) => now - t > WINDOW)) visits.delete(key);
  }
  const recent = (visits.get(address) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX_PER_WINDOW) return true;
  visits.set(address, [...recent, now]);
  return false;
}

const reply = (status: number, body: object, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

function fromThisSite(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === (host ?? new URL(request.url).host);
  } catch {
    return false;
  }
}

/** POST /api/enquiry */
export async function handleEnquiry(request: Request): Promise<Response> {
  if (!fromThisSite(request)) return reply(403, { error: "forbidden" });
  if (!request.headers.get("content-type")?.includes("application/json"))
    return reply(415, { error: "unsupported" });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, { error: "too-large" });
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return reply(400, { error: "invalid" });
  }
  if (typeof data !== "object" || data === null) return reply(400, { error: "invalid" });
  if ((data as Record<string, unknown>)[TRAP]) return reply(400, { error: "rejected" });

  const enquiry = enquirySchema.safeParse(data);
  if (!enquiry.success)
    return reply(400, { error: "invalid", fields: enquiryErrors(enquiry.error) });

  const address =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (tooMany(address))
    return reply(429, { error: "too-many" }, { "Retry-After": String(WINDOW / 1000) });

  const result = await sendEnquiry(enquiry.data);
  if (result === "sent") return reply(200, { ok: true });
  return reply(result === "unconfigured" ? 503 : 502, { error: result });
}
