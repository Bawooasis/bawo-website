import { useEffect, useState } from "react";
import {
  loadPartnerLinkStats,
  type PartnerLinkStatsResult,
} from "../directory/partnerStats";

export default function PartnerEventStats() {
  const [result, setResult] = useState<PartnerLinkStatsResult | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const next = await loadPartnerLinkStats();
      if (!cancelled) setResult(next);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!result) {
    return <p className="portal-muted">Loading partner counts…</p>;
  }

  if (!result.ok) {
    const message =
      result.reason === "signed-out"
        ? "Sign in to the admin Control Center to load clicks, join clicks, and waitlist sign-ups."
        : result.reason === "forbidden"
          ? "This session cannot read partner link events. Admin access is required."
          : "Partner counts are waiting on the partner_link_events migration.";
    return <p className="portal-muted">{message}</p>;
  }

  return (
    <div className="portal-list">
      <p className="portal-muted">Clicks / join clicks / waitlist sign-ups</p>
      {result.rows.map((row) => (
        <article className="portal-list-row" key={row.code}>
          <div className="portal-list-main">
            <strong>{row.displayName}</strong>
            <span>
              {row.code} · /{row.slug}
            </span>
          </div>
          <span className="portal-status is-success">
            {row.clicks} / {row.joinClicks} / {row.waitlistSignups}
          </span>
        </article>
      ))}
    </div>
  );
}
