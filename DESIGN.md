# BawoSocial web design system

Standards for joinbawo.com and the business side. Keep this in step with the app.
Last updated Dec 31, 2026.

## Canvas
- One background for every page, taken from the app splash: near-black violet
  `#05000b` at the top, into deep aubergine `#150019` / `#1c0320`, with a low
  ember glow at the bottom and slow drifting plum light (38s loop, off for
  reduced motion).
- Homepage: `.bawo-page-bg-base` in `src/styles/v3.css`. Every other page:
  `<SiteCanvas />` (`src/components/SiteCanvas.tsx`) plus `.bawo-on-canvas` on
  the page root.
- No section lines and no color bands between parts. Parts rise in on scroll.

## Header
- Dark blur that fades out at its bottom edge (masked layer), no line, no shadow.
- Nav is plain text links, 1.05rem, no pill, no dividers. Gold on hover.
- Other pages use `.bawo-canvas-header` for the same header.

## Photo card (the standard card)
Matches the app's Featured Space card.
- Full-bleed real photo (never AI images), rounded 1.75rem, soft drop shadow.
- A blur + plum shade rising from the bottom ~58% of the card
  (`backdrop-filter: blur(20px)`, masked from transparent to solid).
- Title and one short line sit right on the photo, bottom left.
  No boxed glass panel and no border.
- Title: Outfit 800, white. Line: ivory at 82%.
- Classes: `.v3-space`, `.v3-space__img`, `.v3-space__blur`, `.v3-space__text`.
- Layout: 2 big + 3 on desktop, 1 wide + 2 per row on tablet, 1 per row on phone.

## Words
- Brand name is always "BawoSocial". Spaces, never Circles.
- Spaces are about people supporting each other, not just meetups.
- For the whole Black and Afro diaspora; no NYC-only or one-country framing in
  brand copy. Events name Afrobeats, amapiano, dancehall and soca.
- The business entry point is "For businesses"; organizer kits are "For organizers".

## Colors
- Yellow `#F5B82E`, light gold `#FFE5A0`, deep gold `#B8750E` (brand kit v2).
- Ivory text `#F4ECDE`. Fonts and type tokens do not change.
