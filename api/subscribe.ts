import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createHash } from "crypto";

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

  const { email, name, ref } = req.body ?? {};

  if (!email || typeof email !== "string") {
    return res.status(400).json({ error: "Email is required" });
  }

  const partnerRef =
    typeof ref === "string" && /^[A-Z0-9-]{3,40}$/.test(ref.trim().toUpperCase())
      ? ref.trim().toUpperCase()
      : "";

  const subscriberHash = createHash("md5")
    .update(email.toLowerCase())
    .digest("hex");

  const mergeFields: Record<string, string> = {};
  if (name && typeof name === "string") {
    mergeFields.FNAME = name;
  }
  if (partnerRef) {
    mergeFields.PARTNER = partnerRef;
  }

  const authHeader = `Basic ${Buffer.from(`anystring:${apiKey}`).toString("base64")}`;
  const url = `https://${server}.api.mailchimp.com/3.0/lists/${audienceId}/members/${subscriberHash}`;

  const upsert = (fields: Record<string, string>) =>
    fetch(url, {
      method: "PUT",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email_address: email,
        status_if_new: "subscribed",
        merge_fields: fields,
      }),
    });

  try {
    let response = await upsert(mergeFields);
    let data = (await response.json()) as MailchimpBody;

    if (!response.ok && partnerRef && isMissingPartnerMergeField(data)) {
      const withoutPartner = { ...mergeFields };
      delete withoutPartner.PARTNER;
      response = await upsert(withoutPartner);
      data = (await response.json()) as MailchimpBody;
    }

    if (!response.ok) {
      console.error("Mailchimp API error:", data);
      const message =
        data.title === "Member Exists"
          ? "You're already on the list!"
          : "Subscription failed. Please try again.";
      return res.status(response.status).json({ error: message });
    }

    if (partnerRef) {
      const tagResponse = await fetch(`${url}/tags`, {
        method: "POST",
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tags: [{ name: `partner:${partnerRef}`, status: "active" }],
        }),
      });
      if (!tagResponse.ok) {
        console.error("Mailchimp partner tag failed:", tagResponse.status);
      }
    }

    return res.status(200).json({ success: true, status: data.status });
  } catch (err) {
    console.error("Mailchimp request failed:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

type MailchimpBody = {
  id?: string;
  message?: string;
  title?: string;
  detail?: string;
  status?: number | string;
  errors?: Array<{ field?: string }>;
};

function isMissingPartnerMergeField(data: MailchimpBody): boolean {
  if (data.errors?.some((error) => error.field?.toUpperCase() === "PARTNER")) {
    return true;
  }
  const detail = `${data.title || ""} ${data.detail || ""}`.toLowerCase();
  return detail.includes("merge field");
}
