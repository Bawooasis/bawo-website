import { Building2, CalendarDays, Compass, Sparkles, Users } from "lucide-react";
import { CONTENT } from "../constants/content";
import { IMAGES } from "../constants/images";

export default function CommunityCirclesSection() {
  const { eyebrow, title, subtitle, items, showcase } = CONTENT.communityCircles;

  return (
    <section
      id="spaces"
      className="relative bawo-scroll-anchor bawo-scene bawo-scene--circles py-10 md:py-14 bg-transparent section-contain"
      aria-labelledby="spaces-heading"
    >
      <span id="community-circles" aria-hidden="true" className="absolute top-0" />
      <div className="relative z-10 container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F5B82E]/35 bg-[#180B24]/75 px-4 py-1.5 text-sm font-bold tracking-wide text-[#F5B82E] backdrop-blur-xl">
            <Users className="w-3.5 h-3.5 shrink-0" aria-hidden />
            <span>{eyebrow}</span>
          </div>
          <h2
            id="spaces-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#F4ECDE] font-display leading-[1.1] tracking-tight"
          >
            {title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#F4ECDE]/80 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Wider circle cards: rail on desktop, stacked/2-up on smaller screens */}
        <div className="bawo-circles-rail mb-12 md:mb-16" role="list">
          {items.map((circle) => (
            <article
              key={circle.id}
              role="listitem"
              className="bawo-circle-card glass-card group overflow-hidden rounded-2xl flex flex-col transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="relative bawo-circle-card__media w-full overflow-hidden bg-[#07050B]">
                <img
                  src={circle.image}
                  alt={`${circle.title}, BawoSocial community Space`}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${circle.imagePosition}`}
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07050B] via-[#07050B]/25 to-transparent" />
                <span className="bawo-circle-card__badge absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#07050B]/85 backdrop-blur-md border border-[#F5B82E]/35 px-3 py-1.5 text-xs sm:text-sm font-bold text-[#F5B82E] whitespace-nowrap">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden />
                  <span>{circle.badge}</span>
                </span>
              </div>

              <div className="bawo-circle-card__body p-6 sm:p-7 flex-1 flex flex-col">
                <div className="bawo-circle-card__copy space-y-3">
                  <h3 className="bawo-circle-card__title text-[1.4rem] sm:text-[1.55rem] font-bold font-display text-[#F4ECDE] leading-[1.2]">
                    {circle.title}
                  </h3>
                  <p className="bawo-circle-card__tag text-xs font-bold uppercase tracking-wider text-[#FFE5A0] flex items-center gap-1.5 h-5">
                    <Users className="w-3.5 h-3.5 shrink-0 text-[#F5B82E]" aria-hidden />
                    <span className="truncate">{circle.members}</span>
                  </p>
                  <p className="bawo-circle-card__desc text-sm text-[#F4ECDE]/80 leading-[1.55]">
                    {circle.description}
                  </p>
                </div>

                <div className="bawo-circle-card__footer mt-auto space-y-3 pt-5">
                  <div className="bawo-circle-card__voice rounded-xl border border-[#F5B82E]/25 bg-[#07050B]/65 px-3.5 py-2.5 flex items-start gap-2.5 min-h-[4.75rem]">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5B82E] text-[#07050B]">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#FFE5A0] leading-snug">
                        {circle.nextGathering}
                      </p>
                      <p className="text-xs text-[#F4ECDE]/70 leading-snug mt-0.5 line-clamp-2">
                        {circle.purpose}
                      </p>
                    </div>
                  </div>

                  <div className="bawo-circle-card__gist rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3">
                    <p className="text-sm font-medium text-[#F4ECDE]/75 leading-snug">
                      {circle.prompt}
                    </p>
                  </div>

                  <a
                    href={CONTENT.hero.joinHref}
                    className="inline-flex items-center gap-1.5 h-5 text-sm font-bold text-[#F5B82E] hover:text-[#FFE5A0] transition-colors"
                  >
                    <span>Join BawoSocial →</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F5B82E]/40 bg-[#F5B82E]/12 px-3.5 py-1.5 text-sm font-bold uppercase tracking-wider text-[#FFE5A0]">
                <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden />
                <span>{showcase.kicker}</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <img
                  src={IMAGES.assets.mark}
                  alt="BawoSocial emblem"
                  className="w-14 h-14 object-contain shrink-0"
                  width={256}
                  height={256}
                  decoding="async"
                />
                <h3 className="text-3xl sm:text-4xl md:text-[2.65rem] font-bold font-display text-[#F4ECDE] leading-tight">
                  {showcase.title}
                </h3>
              </div>

              <p className="text-[#F4ECDE]/85 text-base sm:text-lg leading-relaxed">
                {showcase.body}
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1">
                {showcase.tags.map((tag) => (
                  <span
                    key={tag}
                    className="glass-pill px-3.5 py-1.5 text-sm font-semibold text-[#FFE5A0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <a
                  href="/businesses"
                  className="bawo-cta-premium inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full min-h-12 px-7 text-sm font-bold no-underline transition-transform hover:-translate-y-0.5"
                >
                  <Building2 className="w-4 h-4 shrink-0 text-[#07050B]" aria-hidden />
                  <span>Partner with us</span>
                </a>
                <a
                  href={CONTENT.hero.joinHref}
                  className="bawo-cta-outline inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full min-h-12 px-7 text-sm font-bold text-[#F4ECDE] no-underline transition-transform hover:-translate-y-0.5"
                >
                  <span>Join BawoSocial</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="bawo-circles-phone relative w-full max-w-[17rem]">
                <img
                  src={IMAGES.exploreEatPhone}
                  alt="BawoSocial Explore screen listing African and Caribbean food spots like BUKA in Clinton Hill and Chuka's Kitchen in Jamaica, Queens"
                  width={860}
                  height={1802}
                  className="w-full h-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
