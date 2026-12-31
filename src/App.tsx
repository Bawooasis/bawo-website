import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { FaqV3, FeaturesV3, FooterV3, JoinV3, MissionV3, WhyV3 } from "./components/HomeLowerV3";
import SandBackground from "./components/SandBackground";
import SpacesGallery from "./components/SpacesGallery";
import ExplorePhonesSection from "./components/ExplorePhonesSection";
import FoundingMemberButton from "./components/FoundingMemberButton";
import HeroAppPreview from "./components/HeroAppPreview";
import HeroNextPreview from "./components/HeroNextPreview";
import HeroSecondaryBar from "./components/HeroSecondaryBar";
import PartnerWithUsSection from "./components/PartnerWithUsSection";
import SiteHeader from "./components/SiteHeader";
import { CONTENT } from "./constants/content";
import { scrollToWaitlist } from "./utils/scrollToWaitlist";
import "./styles/refresh.css";
import "./styles/v3.css";


// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

function App() {

  // Animation refs
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const subheadlineRef = useRef(null);
  const ctaRef = useRef(null);
  const mockupRef = useRef(null);

  // Each part of the page rises in as it scrolls into view (Dec 31, v4 flow)
  useEffect(() => {
    const root = document.querySelector(".bawo-v3");
    if (!root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const parts = Array.from(root.querySelectorAll<HTMLElement>(".v3-section, [data-v3-flow]"));
    parts.forEach((el) => el.classList.add("v3-reveal"));
    root.classList.add("v3-reveal-on");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    parts.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Animation setup
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    ScrollTrigger.config({ limitCallbacks: true });

    const ctx = gsap.context(() => {
      // Hero entrance — staggered, transform-only where possible for 60fps
      const heroTimeline = gsap.timeline({
        defaults: { ease: "power2.out", force3D: true },
      });

      // Transform-only entrance — keep opacity at 1 so first paint / hydration
      // never blanks the hero behind a solid canvas flash.
      heroTimeline
        .from(headlineRef.current, {
          y: 16,
          duration: 0.9,
          clearProps: "transform",
          immediateRender: false,
        })
        .from(
          subheadlineRef.current,
          {
            y: 10,
            duration: 0.75,
            clearProps: "transform",
            immediateRender: false,
          },
          "-=0.55",
        )
        .from(
          mockupRef.current,
          {
            x: 20,
            duration: 0.95,
            clearProps: "transform",
            immediateRender: false,
          },
          "-=0.65",
        )
        .from(
          ctaRef.current,
          {
            y: 10,
            duration: 0.7,
            clearProps: "transform",
            immediateRender: false,
          },
          "-=0.35",
        );

      // Scroll-triggered batch — opacity + translateY only (GPU composited)
      gsap.set(".animate-on-scroll", { opacity: 0, y: 20 });
      ScrollTrigger.batch(".animate-on-scroll", {
        interval: 0.15,
        batchMax: 4,
        start: "top 92%",
        onEnter: (els) =>
          gsap.to(els, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.06,
            ease: "power2.out",
            force3D: true,
            overwrite: true,
            clearProps: "transform",
          }),
      });


    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bawo-refresh bawo-v3 min-h-screen relative">
      <div className="fixed inset-0 z-0 bawo-page-bg-base" aria-hidden />
      <SandBackground />

      <SiteHeader onJoinClick={scrollToWaitlist} />

      <div className="bawo-page-shell relative z-10 bg-transparent min-h-screen overflow-x-clip pb-[var(--bawo-mobile-sticky-cta-height)] sm:pb-0">
        {/* Hero */}
        <section
          ref={heroRef}
          className="bawo-hero-section bawo-hero-cinematic relative flex min-h-[100dvh] flex-col overflow-hidden"
        >
          <div className="bawo-hero-cinematic__shade" aria-hidden />

          <div className="bawo-hero-cinematic__top">
            <a
              href="/businesses"
              className="bawo-hero-cinematic__pill bawo-hero-cinematic__pill--business"
            >
              <Building2 className="h-3 w-3 text-[#F5B82E] shrink-0" aria-hidden />
              <span>Partner with us</span>
            </a>
            <button
              type="button"
              className="bawo-hero-cinematic__pill bawo-hero-cinematic__pill--solid"
              onClick={scrollToWaitlist}
            >
              Join BawoSocial
            </button>
          </div>

          <div className="bawo-hero-cinematic__stage relative z-10 flex flex-col">
            <div className="bawo-hero-cinematic__main">
              <div className="bawo-hero-cinematic__copy-col">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F5B82E]/40 bg-[#180B24]/75 px-3.5 py-1.5 text-sm font-bold tracking-wide text-[#FFE5A0] backdrop-blur-xl mb-1">
                                    <span>{CONTENT.hero.kicker}</span>
                </div>
                <h1 ref={headlineRef} className="bawo-hero-cinematic__title font-display">
                  {CONTENT.hero.title.lead}
                  <br />
                  <span className="bawo-hero-neon">{CONTENT.hero.title.highlight}</span>
                </h1>
                <p ref={subheadlineRef} className="bawo-hero-cinematic__copy">
                  {CONTENT.hero.subtitle}
                </p>
                <div ref={ctaRef} className="bawo-hero-cinematic__footer-actions">
                  <a href="/nyc" className="bawo-hero-cinematic__pill">
                    Browse businesses
                  </a>
                  <a href="/nyc#events" className="bawo-hero-cinematic__pill">
                    See events
                  </a>
                  <a href="/businesses" className="bawo-hero-cinematic__pill bawo-hero-cinematic__pill--business">
                    <Building2 className="h-3 w-3 text-[#F5B82E]" aria-hidden />
                    <span>Partner with us</span>
                  </a>
                </div>
                <ul className="bawo-hero-proof" aria-label="BawoSocial at a glance">
                  {["140+ places we’ve checked", "Free to join", "Spaces that have your back"].map((item) => (
                    <li key={item} className="bawo-hero-proof__item">
                      <span className="bawo-hero-proof__dot" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div ref={mockupRef} className="bawo-hero-cinematic__phone">
                <HeroAppPreview className="bawo-hero-mockup--compact" />
              </div>
            </div>
          </div>
        </section>

        <section data-v3-flow className="relative bg-transparent py-16 md:py-24 overflow-x-clip">
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-screen-2xl w-full">
            <div className="w-full space-y-5 sm:space-y-6">
              <HeroNextPreview />

              <div
                className="w-full max-w-[22rem] sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto bawo-hero-share-strip"
                aria-label="Secondary actions"
              >
                <HeroSecondaryBar layout="strip" />
              </div>
            </div>
          </div>
        </section>

        <SpacesGallery />

        <ExplorePhonesSection />

        <MissionV3 />

        <PartnerWithUsSection />

        <WhyV3 />

        <FeaturesV3 />

        <JoinV3 />

        <FaqV3 />

        {/* Footer */}
        <div className="contents">
          {/* Phone sticky CTA — only below sm, where header Join is hidden */}
          <div
            className="sm:hidden mobile-sticky-cta bg-[#07050B]/92 backdrop-blur-xl border-t border-[#F5B82E]/25"
            data-bawo-mobile-sticky
          >
            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex flex-col min-w-0 gap-0.5">
                <span className="text-[#F4ECDE] font-bold text-sm">BawoSocial</span>
                <span className="text-[#FFE5A0]/75 font-medium text-sm tracking-wide">
                  For the Afro diaspora
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <FoundingMemberButton
                  label="Join BawoSocial"
                  variant="primary"
                  size="sm"
                  className="max-w-[11rem]"
                  onClick={scrollToWaitlist}
                />
              </div>
            </div>
          </div>
        </div>
        <FooterV3 />

      </div>
    </div>
  );
}

export default App;
