/**
 * Public social profiles for the marketing site (footer + JSON-LD sameAs).
 *
 * Only networks with a real, already-known profile URL belong here.
 * Do not invent handles. LinkedIn and X stay out of the public UI until
 * final URLs exist (TODO — not listed below, not rendered).
 *
 * Share intents (WhatsApp, copy link) live in `CONTENT.hero` / share bars,
 * not here.
 */

export type SocialNetwork = "instagram" | "tiktok" | "linkedin" | "youtube";

export type SocialLink = {
  id: SocialNetwork;
  label: string;
  href: string;
};

/**
 * LinkedIn and YouTube: Alex asked for them (Dec 30). Leave href empty
 * until he gives the real profile URLs; empty entries are not rendered.
 */
const ALL_SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/bawo.social/",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@bawosocial",
  },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@bawosocial" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/bawosocial/" },
] as const;

export const SOCIAL_LINKS: readonly SocialLink[] = ALL_SOCIAL_LINKS.filter(
  (link) => link.href.length > 0,
);

export const SOCIAL_PROFILE_URLS: readonly string[] = SOCIAL_LINKS.map(
  (link) => link.href,
);
