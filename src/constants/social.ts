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

export type SocialNetwork = "instagram" | "tiktok";

export type SocialLink = {
  id: SocialNetwork;
  label: string;
  href: string;
};

export const SOCIAL_LINKS: readonly SocialLink[] = [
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
] as const;

export const SOCIAL_PROFILE_URLS: readonly string[] = SOCIAL_LINKS.map(
  (link) => link.href,
);
