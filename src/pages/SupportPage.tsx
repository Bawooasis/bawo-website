import LegalPageLayout from "../components/LegalPageLayout";
import { SUPPORT_EMAIL, SUPPORT_PAGE } from "../constants/legal";

export default function SupportPage() {
  return (
    <LegalPageLayout
      kicker="Help"
      title={SUPPORT_PAGE.title}
      updated={SUPPORT_PAGE.updated}
    >
      <p className="text-base leading-relaxed text-[#F4ECDE]/85">
        {SUPPORT_PAGE.intro}
      </p>

      <div className="rounded-2xl border border-[#F5B82E]/25 bg-[#F5B82E]/10 px-5 py-5">
        <p className="text-base leading-relaxed text-[#FFE5A0]">
          {SUPPORT_PAGE.emailPrompt}
        </p>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-[#F5B82E] px-5 text-sm font-bold text-[#07050B] transition-transform hover:-translate-y-0.5"
        >
          Email {SUPPORT_EMAIL}
        </a>
      </div>

      <section>
        <h2 className="font-display text-2xl font-bold text-[#F4ECDE]">FAQ</h2>
        <div className="mt-6 space-y-6">
          {SUPPORT_PAGE.faqs.map((faq) => (
            <article key={faq.question}>
              <h3 className="text-lg font-bold text-[#F4ECDE]">{faq.question}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#F4ECDE]/80">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-2 text-sm text-[#F4ECDE]/70">
        <p>
          Related:{" "}
          <a href="/privacy" className="text-[#F5B82E] hover:underline">
            Privacy Policy
          </a>
          ,{" "}
          <a href="/terms" className="text-[#F5B82E] hover:underline">
            Terms of Service
          </a>
          ,{" "}
          <a href="/affiliate-disclosure" className="text-[#F5B82E] hover:underline">
            Affiliate disclosure
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
