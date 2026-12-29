import LegalPageLayout from "../components/LegalPageLayout";
import {
  AFFILIATE_DISCLOSURE_LINE,
  SUPPORT_EMAIL,
  TERMS_PAGE,
} from "../constants/legal";

export default function TermsPage() {
  return (
    <LegalPageLayout title={TERMS_PAGE.title} updated={TERMS_PAGE.updated}>
      <p className="text-base leading-relaxed text-[#F4ECDE]/85">
        {TERMS_PAGE.intro}
      </p>

      {TERMS_PAGE.sections.map((section) => (
        <section key={section.heading}>
          <h2 className="font-display text-2xl font-bold text-[#F4ECDE]">
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-3 text-base leading-relaxed text-[#F4ECDE]/80"
            >
              {paragraph}
            </p>
          ))}
          {section.heading === "Ticket purchases and third party sites" ? (
            <p className="mt-4 rounded-2xl border border-[#F5B82E]/25 bg-[#F5B82E]/10 px-5 py-4 text-base leading-relaxed text-[#FFE5A0]">
              {AFFILIATE_DISCLOSURE_LINE}{" "}
              <a
                href="/affiliate-disclosure"
                className="font-semibold text-[#F5B82E] underline-offset-2 hover:underline"
              >
                Affiliate disclosure
              </a>
            </p>
          ) : null}
        </section>
      ))}

      <p className="text-sm text-[#F4ECDE]/65">
        Questions?{" "}
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="font-semibold text-[#F5B82E] hover:underline"
        >
          {SUPPORT_EMAIL}
        </a>
      </p>
    </LegalPageLayout>
  );
}
