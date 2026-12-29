import { Building2, Handshake, Home, Package, Scale, Store } from "lucide-react";
import { CONTENT } from "../constants/content";

const audiences = [
  { label: "Restaurants, kitchens & nightlife", Icon: Home },
  { label: "Braiding salons, barbers & fashion", Icon: Store },
  { label: "Immigration, legal, tax & healthcare pros", Icon: Scale },
  { label: "Food markets & cargo", Icon: Package },
] as const;

export default function PartnerWithUsSection() {
  const { headline, body, ctaLabel, inquiryEmail, emailSubject } = CONTENT.partnerWithUs;
  const mailHref = `mailto:${inquiryEmail}?subject=${encodeURIComponent(emailSubject)}`;

  return (
    <section id="partner-with-us" className="v3-section relative" aria-labelledby="partner-with-us-heading">
      <div className="v3-wrap v3-wrap--narrow text-center">
        <p className="v3-eyebrow">
          <Handshake className="h-4 w-4" aria-hidden />
          For organizers and owners
        </p>
        <h2 id="partner-with-us-heading" className="v3-h2">
          {headline}
        </h2>
        <p className="v3-lead">{body}</p>
        <ul className="v3-tags" role="list">
          {audiences.map(({ label, Icon }) => (
            <li key={label}>
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
        <div className="v3-partner__actions">
          <a href="/businesses" className="v3-btn v3-btn--solid">
            <Building2 className="h-4 w-4" aria-hidden />
            {ctaLabel}
          </a>
          <a href={mailHref} className="v3-btn v3-btn--ghost">
            Contact partnerships
          </a>
        </div>
      </div>
    </section>
  );
}
