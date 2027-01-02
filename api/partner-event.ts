import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createHash } from "crypto";

/**
 * Partner event inbox. A partner sends one event from joinbawo.com/partners and
 * it is saved as a draft (moderation_status = pending) through the database
 * function public.submit_partner_event. It shows in joinbawo.com/admin under
 * Event submissions and reaches the app only after it is approved there.
 *
 * Uses only the browser-public Supabase key: the database function is the one
 * thing that key can call to write, and it can only ever write a pending draft.
 * If the sender is already on the Mailchimp list, the event is also added as a
 * note on their contact (best effort; never subscribes anyone).
 */

const DEFAULT_SUPABASE_URL = "https://wyarfsymnyrraowwluhf.supabase.co";
const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind5YXJmc3ltbnlycmFvd3dsdWhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5NTY3MTYsImV4cCI6MjA4NzMxNjcxNn0.wmET17KAduP60VHCSmKeVADKfHcpM3-m53EzeGnQy2I";

export const EVENT_SUBMITTED_TAG = "Partner: Event submitted";

export type PartnerEventInput = {
  contact_name: string;
  contact_email: string;
  organization: string;
  partner_type: string;
  title: string;
  starts_at: string;
  ends_at: string | null;
  venue_name: string;
  location: string;
  city: string;
  url: string;
  image_url: string;
  description: string;
  category: string;
  note: string;
};

export type ParseResult =
  | { ok: true; value: PartnerEventInput }
  | { ok: false; error: string; spam?: boolean };

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function cleanMultiline(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").trim().slice(0, max);
}

function isHttpsUrl(value: string): boolean {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && parsed.hostname.includes(".");
  } catch {
    return false;
  }
}

function isoOrNull(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const ms = Date.parse(value);
  return Number.isNaN(ms) ? null : new Date(ms).toISOString();
}

/** Checks the form body the same way the database does, so most mistakes get a clear message fast. */
export function parsePartnerEventBody(body: unknown, nowMs = Date.now()): ParseResult {
  const raw = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;

  // Hidden field real people never fill in.
  if (clean(raw.company_site, 200)) {
    return { ok: false, error: "Submission failed", spam: true };
  }

  const value: PartnerEventInput = {
    contact_name: clean(raw.name, 80),
    contact_email: clean(raw.email, 200).toLowerCase(),
    organization: clean(raw.organization, 120),
    partner_type: clean(raw.partnerType, 60),
    title: clean(raw.title, 140),
    starts_at: isoOrNull(raw.startsAt) || "",
    ends_at: isoOrNull(raw.endsAt),
    venue_name: clean(raw.venueName, 120),
    location: clean(raw.location, 200),
    city: clean(raw.city, 80) || "New York",
    url: clean(raw.url, 500),
    image_url: clean(raw.imageUrl, 500),
    description: cleanMultiline(raw.description, 2000),
    category: clean(raw.category, 40).toLowerCase(),
    note: cleanMultiline(raw.note, 500),
  };

  if (value.contact_name.length < 2) return { ok: false, error: "Please add your name" };
  if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(value.contact_email)) {
    return { ok: false, error: "Please add a valid email" };
  }
  if (value.organization.length < 2) {
    return { ok: false, error: "Please add your organization or brand" };
  }
  if (value.title.length < 3) return { ok: false, error: "Please add the event name" };
  if (!value.starts_at) return { ok: false, error: "Please add when the event starts" };
  const startMs = Date.parse(value.starts_at);
  if (startMs < nowMs - 60 * 60 * 1000) {
    return { ok: false, error: "That start time has already passed" };
  }
  if (startMs > nowMs + 400 * 24 * 60 * 60 * 1000) {
    return { ok: false, error: "That start time is too far ahead" };
  }
  if (value.ends_at) {
    const endMs = Date.parse(value.ends_at);
    if (endMs < startMs || endMs > startMs + 7 * 24 * 60 * 60 * 1000) {
      return { ok: false, error: "End time should be after the start and within a week" };
    }
  }
  if (!value.venue_name && !value.location) {
    return { ok: false, error: "Please add the venue or address" };
  }
  if (!isHttpsUrl(value.url)) {
    return { ok: false, error: "Ticket link should start with https://" };
  }
  if (value.image_url && !isHttpsUrl(value.image_url)) {
    return { ok: false, error: "Flyer link should start with https://" };
  }
  return { ok: true, value };
}

/** Turns a database refusal into words for the partner; anything unexpected stays generic. */
export function messageForDbError(payload: unknown): { status: number; message: string } {
  const err = (payload && typeof payload === "object" ? payload : {}) as {
    code?: string;
    message?: string;
  };
  const message = typeof err.message === "string" ? err.message.slice(0, 200) : "";
  if (err.code === "22023" && message) return { status: 400, message };
  if (err.code === "54000" && message) return { status: 429, message };
  if (err.code === "42501") return { status: 403, message: "We can't list this event" };
  return { status: 500, message: "Could not send your event. Please try again." };
}

async function addMailchimpNote(input: PartnerEventInput): Promise<void> {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const server = process.env.MAILCHIMP_SERVER;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  if (!apiKey || !server || !audienceId) return;

  const hash = createHash("md5").update(input.contact_email).digest("hex");
  const memberUrl = `https://${server}.api.mailchimp.com/3.0/lists/${audienceId}/members/${hash}`;
  const headers = {
    Authorization: `Basic ${Buffer.from(`anystring:${apiKey}`).toString("base64")}`,
    "Content-Type": "application/json",
  };

  // Only contacts already on the list: sending an event is not a signup.
  const member = await fetch(memberUrl, { headers });
  if (!member.ok) return;

  await fetch(`${memberUrl}/tags`, {
    method: "POST",
    headers,
    body: JSON.stringify({ tags: [{ name: EVENT_SUBMITTED_TAG, status: "active" }] }),
  });

  const when = new Date(input.starts_at).toLocaleString("en-US", {
    timeZone: "America/New_York",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const lines = [
    `Event sent from joinbawo.com/partners (waiting for review in the admin portal)`,
    `Event: ${input.title}`,
    `When: ${when} New York time`,
    `Where: ${[input.venue_name, input.location].filter(Boolean).join(", ")}`,
    `Organization: ${input.organization}`,
    `Link: ${input.url}`,
  ];
  await fetch(`${memberUrl}/notes`, {
    method: "POST",
    headers,
    body: JSON.stringify({ note: lines.join("\n").slice(0, 1000) }),
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const parsed = parsePartnerEventBody(req.body ?? {});
  if (!parsed.ok) {
    // Bots get a plain success so they don't retry; nothing is saved.
    if (parsed.spam) return res.status(200).json({ success: true });
    return res.status(400).json({ error: parsed.error });
  }
  const input = parsed.value;

  const supabaseUrl = String(
    process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL,
  ).replace(/\/+$/, "");
  const publishableKey = String(
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY || DEFAULT_SUPABASE_PUBLISHABLE_KEY,
  ).trim();

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/submit_partner_event`, {
      method: "POST",
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${publishableKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        p_contact_name: input.contact_name,
        p_contact_email: input.contact_email,
        p_organization: input.organization,
        p_partner_type: input.partner_type || null,
        p_title: input.title,
        p_starts_at: input.starts_at,
        p_ends_at: input.ends_at,
        p_venue_name: input.venue_name || null,
        p_location: input.location || null,
        p_city: input.city,
        p_url: input.url,
        p_image_url: input.image_url || null,
        p_description: input.description || null,
        p_category: input.category || null,
        p_note: input.note || null,
      }),
    });

    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      console.error("submit_partner_event refused:", payload);
      const { status, message } = messageForDbError(payload);
      return res.status(status).json({ error: message });
    }

    try {
      await addMailchimpNote(input);
    } catch (noteErr) {
      console.error("Mailchimp note for partner event failed:", noteErr);
    }

    return res.status(200).json({ success: true, id: typeof payload === "string" ? payload : null });
  } catch (err) {
    console.error("Partner event request failed:", err);
    return res.status(500).json({ error: "Could not send your event. Please try again." });
  }
}
