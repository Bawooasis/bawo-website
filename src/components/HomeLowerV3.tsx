import { Apple, ArrowRight, Building2, CalendarDays, MapPin, Plus, Sparkles, Users } from "lucide-react";
import { useId, useState } from "react";
import { CONTENT } from "../constants/content";
import { AFFILIATE_DISCLOSURE_LINE } from "../constants/legal";
import { SOCIAL_LINKS } from "../constants/social";
import MailchimpSignupRow from "./MailchimpSignupRow";
import SiteLogo from "./SiteLogo";

/* ---------- Why we built this (no boxes) ---------- */
export function MissionV3() {
  const { title, subtitle, pillars } = CONTENT.communityMission;
  return (
    <section id="community-mission" className="v3-section relative bawo-scroll-anchor" aria-labelledby="mission-heading">
      <div className="v3-wrap">
        <header className="v3-head">
          <p className="v3-eyebrow">Why we built this</p>
          <h2 id="mission-heading" className="v3-h2">
            {title}
          </h2>
          <p className="v3-lead">{subtitle}</p>
        </header>
        <ul className="v3-pillars" role="list">
          {pillars.map((pillar) => (
            <li key={pillar.title} className="v3-pillar">
              <h3 className="v3-h3">{pillar.title}</h3>
              <p className="v3-body">{pillar.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Why BawoSocial (no container) ---------- */
export function WhyV3() {
  const { title, paragraphs } = CONTENT.origin;
  return (
    <section id="about" className="v3-section relative bawo-scroll-anchor" aria-labelledby="about-heading">
      <div className="v3-wrap v3-wrap--narrow text-center">
        <h2 id="about-heading" className="v3-h2">
          {title.lead}
          <span className="v3-gold">{title.highlight}</span>
          {title.closing}
        </h2>
        <div className="v3-why">
          {paragraphs.map((paragraph) =>
            typeof paragraph === "string" ? (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ) : (
              <p key={paragraph.highlight}>
                <span className="v3-gold font-bold">{paragraph.highlight}</span>
                {paragraph.text}
              </p>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Features (no cards) ---------- */
const FEATURE_ICONS = [MapPin, CalendarDays, Users, Sparkles] as const;

export function FeaturesV3() {
  const { title, items } = CONTENT.features;
  return (
    <section id="features" className="v3-section relative bawo-scroll-anchor" aria-labelledby="features-heading">
      <div className="v3-wrap">
        <header className="v3-head">
          <h2 id="features-heading" className="v3-h2">
            {title}
          </h2>
        </header>
        <ul className="v3-features" role="list">
          {items.map((item, index) => {
            const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
            return (
              <li key={item.title} className="v3-feature">
                <span className="v3-feature__icon" aria-hidden>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="v3-h3">{item.title}</h3>
                <p className="v3-body">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Join: the email field lives here, so every Join button lands on it ---------- */
export function JoinV3() {
  const { testflightHref, testflightCta } = CONTENT.hero;
  return (
    <section id="join" className="v3-section v3-join relative bawo-scroll-anchor" aria-labelledby="join-heading">
      <span id="email-section" aria-hidden="true" className="absolute top-0" />
      <span id="early-access" aria-hidden="true" className="absolute top-0" />
      <div className="v3-wrap v3-wrap--narrow text-center">
        <h2 id="join-heading" className="v3-h2">
          Join BawoSocial <span className="v3-gold">and find your people.</span>
        </h2>
        <p className="v3-lead">
          Leave your email and we’ll tell you when new Spaces and events open near you. Starting in New York and New
          Jersey, with more cities to come.
        </p>

        <MailchimpSignupRow className="v3-join__form" buttonLabel="Join BawoSocial" />

        <div className="v3-join__beta">
          <a href={testflightHref} target="_blank" rel="noopener noreferrer" className="v3-btn v3-btn--solid v3-btn--lg">
            <Apple className="h-5 w-5" aria-hidden />
            {testflightCta}
          </a>
          <p className="v3-fine">Free on iPhone through Apple’s TestFlight app.</p>
        </div>

        <div className="v3-join__partner">
          <p className="v3-body">Own a business or run a community?</p>
          <a href="/businesses" className="v3-btn v3-btn--ghost">
            <Building2 className="h-4 w-4" aria-hidden />
            Partner with us
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ: plain list with dividers ---------- */
export function FaqV3() {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);
  const { title, items } = CONTENT.faq;
  return (
    <section id="faq" className="v3-section relative bawo-scroll-anchor" aria-labelledby="faq-heading">
      <div className="v3-wrap v3-faq">
        <div className="v3-faq__intro">
          <h2 id="faq-heading" className="v3-h2">
            {title}
          </h2>
          <p className="v3-body">
            Still have a question? Email{" "}
            <a href="mailto:hello@joinbawo.com" className="v3-link">
              hello@joinbawo.com
            </a>
            .
          </p>
        </div>
        <dl className="v3-faq__list">
          {items.map((item, index) => {
            const isOpen = open === index;
            const panelId = `${baseId}-a-${index}`;
            return (
              <div key={item.question} className={`v3-faq__item${isOpen ? " is-open" : ""}`}>
                <dt>
                  <button
                    type="button"
                    className="v3-faq__q"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <Plus className="v3-faq__icon" aria-hidden />
                  </button>
                </dt>
                <dd id={panelId} className="v3-faq__a" hidden={!isOpen}>
                  {item.answer}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

/* ---------- Footer: short and wide ---------- */
export function FooterV3() {
  const { tagline, copyright, sections } = CONTENT.footer;
  return (
    <footer className="v3-footer">
      <div className="v3-footer__inner">
        <div className="v3-footer__brand">
          <SiteLogo
            className="bawo-site-footer__logo"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
          <p>{tagline}</p>
        </div>
        <nav className="v3-footer__links" aria-label="Quick links">
          {sections.quickLinks.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="v3-footer__social">
          {SOCIAL_LINKS.map((link) => (
            <a key={link.id} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="v3-footer__base">
        <nav className="v3-footer__legal" aria-label="Legal">
          {sections.legal.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href="/admin" className="opacity-60">
            Platform access
          </a>
        </nav>
        <p className="v3-footer__fine">
          {AFFILIATE_DISCLOSURE_LINE} · {copyright}
        </p>
      </div>
    </footer>
  );
}
