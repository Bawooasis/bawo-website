import { familyPartnerByCode } from "./partnerCodes";
import { getPortalConfig } from "../portal/platformApi";

export type PartnerLinkEventType = "click" | "join_click" | "waitlist_signup";

type RecordPartnerLinkEventInput = {
  code: string;
  eventType: PartnerLinkEventType;
  anonId: string;
  path: string;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
};

/**
 * Anon insert into partner_link_events. Prefer return=minimal so PostgREST
 * does not SELECT the new row (anon has no read).
 */
export async function recordPartnerLinkEvent(
  input: RecordPartnerLinkEventInput,
): Promise<boolean> {
  const partner = familyPartnerByCode(input.code);
  if (!partner) return false;
  if (!input.anonId || !input.eventType) return false;

  const { supabaseUrl, publishableKey } = getPortalConfig();
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/partner_link_events`, {
      method: "POST",
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${publishableKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        partner_id: partner.id,
        event_type: input.eventType,
        session_id: input.anonId,
        path: input.path.slice(0, 500),
        meta: {
          ref: partner.code,
          utm_source: input.utmSource || "",
          utm_medium: input.utmMedium || "",
          utm_campaign: input.utmCampaign || "",
        },
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}
