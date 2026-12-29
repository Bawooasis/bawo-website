import LegalPageLayout from "../components/LegalPageLayout";
import {
  AFFILIATE_DISCLOSURE_LINE,
  AFFILIATE_DISCLOSURE_PAGE,
} from "../constants/legal";

export default function AffiliateDisclosurePage() {
  return (
    <LegalPageLayout
      title={AFFILIATE_DISCLOSURE_PAGE.title}
      updated={AFFILIATE_DISCLOSURE_PAGE.updated}
    >
      <p className="rounded-2xl border border-[#F5B82E]/25 bg-[#F5B82E]/10 px-5 py-4 text-base leading-relaxed text-[#FFE5A0]">
        {AFFILIATE_DISCLOSURE_LINE}
      </p>

      <p className="text-base leading-relaxed text-[#F4ECDE]/85">
        {AFFILIATE_DISCLOSURE_PAGE.intro}
      </p>

      {AFFILIATE_DISCLOSURE_PAGE.sections.map((section) => (
        <section key={section.heading}>
          <h2 className="font-display text-2xl font-bold text-[#F4ECDE]">
            {section.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#F4ECDE]/80">
            {section.body}
          </p>
        </section>
      ))}
    </LegalPageLayout>
  );
}
