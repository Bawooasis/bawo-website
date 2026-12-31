import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createHash } from "crypto";

/**
 * Adds an email to the BawoSocial Mailchimp audience and tags it so fans and
 * partners can be emailed separately.
 *
 * Body:
 *   { email, name?, source?: "fan" | "partner", partner?: { type, organization, city, website, message, houseCode } }
 *
 * - source "fan" (the default, also used by older cached pages) gets the tag "Fan".
 * - source "partner" gets the tags "Partner" and "Partner: <type>", and the
 *   partner details are saved as a note on the contact instead of in the name.
 * - Tags and notes are best effort: if Mailchimp refuses them, the signup still counts.
 */

const FAN_TAG = "Fan";
const PARTNER_TAG = "Partner";

type PartnerDetails = {
  type?: unknown;
  organization?: unknown;
  city?: unknown;
  website?: unknown;
  message?: unknown;
  houseCode?: unknown;
};

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.MAILCHIMP_API_KEY;
  const server = process.env.MAILCHIMP_SERVER;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;

  if (!apiKey || !server || !audienceId) {
    console.error("Missing Mailchimp env vars");
    return res.status(500).json({ error: "Server configuration error" });
  }

  const { email, name, source, partner } = (req.body ?? {}) as {
    email?: unknown;
    name?: unknown;
    source?: unknown;
    partner?: PartnerDetails;
  };

  if (!email || typeof email !== "string") {
    return res.status(400).json({ error: "Email is required" });
  }

  const isPartner = source === "partner";
  const firstName = clean(name, 60);

  const subscriberHash = createHash("md5")
    .update(email.toLowerCase())
    .digest("hex");

  const memberUrl = `https://${server}.api.mailchimp.com/3.0/lists/${audienceId}/members/${subscriberHash}`;
  const headers = {
    Authorization: `Basic ${Buffer.from(`anystring:${apiKey}`).toString("base64")}`,
    "Content-Type": "application/json",
  };

  const mergeFields: Record<string, string> = {};
  if (firstName) {
    mergeFields.FNAME = firstName;
  }

  try {
    const response = await fetch(memberUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        email_address: email,
        status_if_new: "subscribed",
        merge_fields: mergeFields,
      }),
    });

    const data = (await response.json()) as { id?: string; message?: string; title?: string; status?: number | string };

    if (!response.ok) {
      console.error("Mailchimp API error:", data);
      const message =
        data.title === "Member Exists"
          ? "You're already on the list!"
          : "Subscription failed. Please try again.";
      return res.status(response.status).json({ error: message });
    }

    // Tags: Fan, or Partner + "Partner: <type>". Adding a tag never removes
    // others, so someone who is both a fan and a partner keeps both.
    const partnerType = isPartner ? clean(partner?.type, 60) : "";
    const tags = isPartner
      ? [PARTNER_TAG, ...(partnerType ? [`${PARTNER_TAG}: ${partnerType}`] : [])]
      : [FAN_TAG];

    try {
      const tagResponse = await fetch(`${memberUrl}/tags`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          tags: tags.map((tagName) => ({ name: tagName, status: "active" })),
        }),
      });
      if (!tagResponse.ok) {
        console.error("Mailchimp tag error:", await tagResponse.text());
      }
    } catch (tagErr) {
      console.error("Mailchimp tag request failed:", tagErr);
    }

    if (isPartner) {
      const field = (label: string, value: unknown, max: number) => {
        const text = clean(value, max);
        return text ? `${label}: ${text}` : "";
      };
      const lines = [
        partnerType ? `Partner type: ${partnerType}` : "",
        field("Organization", partner?.organization, 120),
        field("City", partner?.city, 80),
        field("Website", partner?.website, 200),
        field("House code", partner?.houseCode, 40),
        field("Message", partner?.message, 500),
      ].filter(Boolean);

      if (lines.length > 0) {
        try {
          const noteResponse = await fetch(`${memberUrl}/notes`, {
            method: "POST",
            headers,
            body: JSON.stringify({
              note: `Partner application from joinbawo.com\n${lines.join("\n")}`.slice(0, 1000),
            }),
          });
          if (!noteResponse.ok) {
            console.error("Mailchimp note error:", await noteResponse.text());
          }
        } catch (noteErr) {
          console.error("Mailchimp note request failed:", noteErr);
        }
      }
    }

    return res.status(200).json({ success: true, status: data.status });
  } catch (err) {
    console.error("Mailchimp request failed:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
