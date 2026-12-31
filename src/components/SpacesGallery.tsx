import { Users } from "lucide-react";
import { CONTENT } from "../constants/content";
import { scrollToWaitlist } from "../utils/scrollToWaitlist";

/**
 * Spaces as big photo cards in the BawoSocial card style (same as the app's
 * Featured card): full-bleed photo, a soft blur and shade rising from the
 * bottom, and the text sitting right on the photo. 2 + 3 on desktop.
 */
export default function SpacesGallery() {
  const { eyebrow, title, subtitle, items } = CONTENT.communityCircles;

  return (
    <section
      id="spaces"
      className="v3-section relative bawo-scroll-anchor"
      aria-labelledby="spaces-heading"
    >
      <span id="community-circles" aria-hidden="true" className="absolute top-0" />
      <div className="v3-wrap">
        <div className="v3-head">
          <p className="v3-eyebrow">
            <Users className="h-4 w-4" aria-hidden />
            {eyebrow}
          </p>
          <h2 id="spaces-heading" className="v3-h2">
            {title}
          </h2>
          <p className="v3-lead">{subtitle}</p>
        </div>

        <ul className="v3-spaces" role="list">
          {items.map((space) => (
            <li key={space.id} className="v3-space">
              <img
                src={space.image}
                alt={`${space.title}, a BawoSocial Space`}
                className={`v3-space__img ${space.imagePosition}`}
                loading="lazy"
                decoding="async"
              />
              <div className="v3-space__blur" aria-hidden />
              <div className="v3-space__text">
                <h3 className="v3-space__title">{space.title}</h3>
                <p className="v3-space__line">{space.short}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="v3-spaces__join">
          <button type="button" className="v3-btn v3-btn--solid v3-btn--lg" onClick={scrollToWaitlist}>
            Join BawoSocial
          </button>
        </div>
      </div>
    </section>
  );
}
