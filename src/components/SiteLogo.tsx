import { type MouseEvent } from "react";
import { IMAGES } from "../constants/images";

type SiteLogoProps = {
  className?: string;
  /** Kept for older callers; the brand kit lockup is made for dark surfaces only. */
  tone?: "gold" | "deep";
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

/** BawoSocial horizontal lockup from brand kit v2 (emblem + wordmark, dark surfaces). */
export default function SiteLogo({ className = "", onClick }: SiteLogoProps) {
  return (
    <a
      href="#"
      className={`bawo-site-logo bawo-site-logo--lockup ${className}`.trim()}
      onClick={onClick}
      aria-label="BawoSocial home"
    >
      <img
        src={IMAGES.assets.lockup}
        srcSet={`${IMAGES.assets.lockup} 600w, ${IMAGES.assets.lockup2x} 1200w`}
        sizes="(max-width: 640px) 150px, 200px"
        alt="BawoSocial"
        className="bawo-site-logo__lockup"
        width={600}
        height={200}
        decoding="async"
        fetchPriority="high"
      />
    </a>
  );
}
