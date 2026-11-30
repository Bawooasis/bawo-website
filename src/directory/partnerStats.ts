import { FAMILY_PARTNERS } from "./partnerCodes";
import { getPortalConfig, PlatformApi } from "../portal/platformApi";

export type PartnerLinkStat = {
  code: string;
  displayName: string;
  slug: string;
  clicks: number;
  joinClicks: number;
  waitlistSignups: number;
};

export type PartnerLinkStatsResult =
  | { ok: true; rows: PartnerLinkStat[] }
  | { ok: false; reason: "signed-out" | "forbidden" | "unavailable" };

type EventRow = {
  event_type?: string;
  partner_id?: string;
};

function emptyRows(): PartnerLinkStat[] {
  return FAMILY_PARTNERS.map((partner) => ({
    code: partner.code,
    displayName: partner.displayName,
    slug: partner.slug,
    clicks: 0,
    joinClicks: 0,
    waitlistSignups: 0,
  }));
}

/**
 * Authenticated admin read of partner_link_events.
 * Anon cannot select this table.
 */
export async function loadPartnerLinkStats(): Promise<PartnerLinkStatsResult> {
  const session = new PlatformApi().getSession();
  if (!session?.access_token) return { ok: false, reason: "signed-out" };

  const { supabaseUrl, publishableKey } = getPortalConfig();
  const rows = emptyRows();
  const byId = new Map(FAMILY_PARTNERS.map((partner, index) => [partner.id, index]));
  const pageSize = 1000;
  let from = 0;

  try {
    for (;;) {
      const response = await fetch(
        `${supabaseUrl}/rest/v1/partner_link_events?select=event_type,partner_id&event_type=in.(click,join_click,waitlist_signup)`,
        {
          headers: {
            apikey: publishableKey,
            Authorization: `Bearer ${session.access_token}`,
            Range: `${from}-${from + pageSize - 1}`,
          },
        },
      );
      if (response.status === 401 || response.status === 403) {
        return { ok: false, reason: "forbidden" };
      }
      if (!response.ok) return { ok: false, reason: "unavailable" };
      const batch = (await response.json()) as EventRow[];
      for (const event of batch) {
        const index = event.partner_id ? byId.get(event.partner_id) : undefined;
        if (index == null) continue;
        const row = rows[index];
        if (event.event_type === "click") row.clicks += 1;
        else if (event.event_type === "join_click") row.joinClicks += 1;
        else if (event.event_type === "waitlist_signup") row.waitlistSignups += 1;
      }
      if (batch.length < pageSize || from >= 20000) break;
      from += pageSize;
    }
    return { ok: true, rows };
  } catch {
    return { ok: false, reason: "unavailable" };
  }
}
