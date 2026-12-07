import { useState } from "react";
import {
  currentWelcomePartner,
  dismissPartnerBanner,
} from "./partnerAttribution";

export default function PartnerWelcomeBanner() {
  const [partner, setPartner] = useState(() => currentWelcomePartner());
  if (!partner) return null;

  return (
    <div className="dir-partner-welcome-wrap">
      <div className="dir-partner-welcome" role="status">
        <p>
          {`Welcome from ${partner.displayName} 🇳🇬 — you're part of the BawoSocial family.`}
        </p>
        <button
          type="button"
          onClick={() => {
            dismissPartnerBanner(partner.code);
            setPartner(null);
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
