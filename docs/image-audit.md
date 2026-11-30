# Image audit: likely AI photos

Read-only audit of `origin/main` at `f595201` (30 Nov 2026, about 1:40 PM ET). No files were swapped, uploaded, or deployed.

Scope is images that actually show on the marketing site or on the public directory (groups, businesses, events). Logos, the earth texture, and app-chrome screenshots with no generated photograph inside are listed under reviewed, not flagged.

## How this was checked

- Marketing files: visual review, `exiftool` 12.76, and a byte scan for `c2pa`, `JUMBF`, `midjourney`, `DALL`, `Stable Diffusion`, `firefly`, and `parameters`.
- Directory: public Supabase REST on `nigerian_restaurants`, `community_resources`, `external_events`, and `groups` (anon key already in `src/portal/platformApi.ts`). Reads only.
- `public.groups` returned `[]` (`content-range: */0`). Marketing circles are the five bundled covers, not database rows.
- `community_groups` and `circles` are not tables. Verbatim errors are at the bottom.

No marketing original had C2PA data, a camera Make/Model, or a generator Software tag. Circle JPGs only carry a generic sRGB ICC profile. Absence of EXIF is not proof by itself. Flags below also use visible artifacts (broken lettering, plastic skin, repeated faces, fantasy composites).

## Flagged images

Responsive copies (`-430`, `-645`, `-860`, plus `.webp`, `.avif`, `.png`) are the same picture as the canonical file. One row covers the set.

| File or row | Where it shows | Why it is flagged | Proposed replacement | License |
| --- | --- | --- | --- | --- |
| `src/assets/images/groups/new-to-nyc.jpg` | Home, Community Circles, card “New to NYC” | Stock-AI arrival scene: wet street, steam, taxi, and a posed traveler. No camera or generator metadata. | [Woman with a suitcase on a city street](https://www.pexels.com/photo/high-angle-shot-of-a-woman-carrying-a-suitcase-on-a-city-street-13517132/) | [Pexels License](https://www.pexels.com/license/) |
| `src/assets/images/groups/safe-space-sisterhood.jpg` | Home, Community Circles, card “Safe Space for the Girls” | Three women, a rainbow, and a skyline in one frame. Classic generated “friends at golden hour” look. No camera metadata. | [Two women talking on a city bench](https://www.pexels.com/photo/happy-black-woman-talking-to-unrecognizable-girlfriend-on-city-bench-5965589/) (Pexels lists a camera shutter speed) | [Pexels License](https://www.pexels.com/license/) |
| `src/assets/images/groups/afro-food-chop.jpg` | Home, Community Circles, card “Nigerian Food & Chop NYC” | Heat-lamp kitchen with too-perfect jollof, grilled fish, and plantain. Same look as the jollof card inside the Ask AI phone shot. | BUKA’s own published photo: [owner.com funnel image](https://static-content.owner.com/funnel/images/23cea364-7252-498b-9a5c-5a5f7e47ab5e?v=5919230585) on [bukanewyork.com](https://bukanewyork.com/). Same byte size (2,664,198) as the directory file `resource-images/restaurants/buka-egusi-hero.jpg`. | The restaurant’s own photo, already public on their site and on the directory. Not a stock license. |
| `src/assets/images/groups/wellness-golden-hour.jpg` | Home, Community Circles, card “Mental Wellness, Faith & Reflection”. The same face is the hero of `phone-start-circle.jpg`. | Airbrushed close-up, perfect teeth, no camera EXIF, shipped in the same cover set as the images above. | [Smiling woman in a park](https://www.pexels.com/photo/smiling-woman-chatting-on-smartphone-in-park-3783521/) (Pexels lists Canon EOS 5D Mark III) | [Pexels License](https://www.pexels.com/license/) |
| `src/assets/images/groups/brotherhood-nyc.jpg` | Home, Community Circles, card “Brotherhood NYC” | Night skyline, three matching suits, and the same “everyone laughing at once” staging as the sisterhood cover. No camera metadata. | [Three people laughing at a table](https://unsplash.com/photos/three-people-sitting-in-front-of-table-laughing-together-g1Kr4Ozfoac) (Unsplash lists Canon EOS 6D) | [Unsplash License](https://unsplash.com/license) |
| `src/assets/images/new-splash-screen.jpg` (copy also at `public/new-splash-screen.jpg`) | Home, Community Circles, right-hand artwork | Fantasy composite: glowing globe, pin network, floating kola nut, and a skyline. Illustration, not a photograph. | Plain branded placeholder: the existing mark `src/assets/images/bawo-mark.png` on flat `#1C132B`. There is no real place or event in this picture, so no stock photo is proposed. | Already in the repo. No new license. |
| `src/assets/images/brooklyn/bk-02.png` | Home, “Building the Network”, Brooklyn hub | JPEG data in a `.png` name. Wrapper text repeats broken “DioL”. Street furniture looks like the UK, not Brooklyn. | [Hancock Street brownstones, Brooklyn](https://www.pexels.com/photo/brown-concrete-structure-under-sunny-sky-404173/) | [Pexels License](https://www.pexels.com/license/) |
| `src/assets/images/phone-community.jpg` and `src/assets/images/hero-app-community-mockup.jpg`, plus their `-860` / webp / avif siblings | Hero phone, and the Community card in Explore phones | The framed UI is a screenshot. The card photo (“NYC Community Lounge”) is the same generated lounge scene: red booth, skyline bokeh, three people laughing. | Keep the device frame. Replace the inner photo with [friends at a bar](https://www.pexels.com/photo/men-and-woman-drinking-beer-and-eating-snacks-in-a-bar-6816904/) (Pexels lists Canon EOS 5D Mark III), then re-export the screenshot. | [Pexels License](https://www.pexels.com/license/) |
| `src/assets/images/phone-events.jpg` and size/format siblings | Hero carousel, “Afrobeats, Owambe & Linkups” | Flyer text is broken: “WITH ID ID” and “RS:9PM”. Face, glasses, and lighting are poster-AI. | Use the promoter’s own art for a real listing already in `external_events`: [Afrobeats & Amapiano at Mehanata](https://www.eventbrite.com/e/afrobeats-amapiano-afrowaves-party-at-mehanata-nyc-tickets-1987397890590) (6 Dec 2026). Row image: `https://img.evbuc.com/https%3A%2F%2Fcdn.evbuc.com%2Fimages%2F1172902725%2F224446574590%2F1%2Foriginal.20251213-143012`. Re-export the phone frame around that flyer. | The promoter’s Eventbrite image. Not a free-stock license. This machine got HTTP 403 from `img.evbuc.com`, so that poster was not opened. |
| `src/assets/images/phone-start-circle.jpg` and size/format siblings | Hero carousel, “Discover Naija NYC Spaces” | Embeds the wellness portrait above. | Same park photo as the wellness row. Re-export the frame. | [Pexels License](https://www.pexels.com/license/) |
| `src/assets/images/phone-ask-ai.jpg` and size/format siblings | Hero carousel, “Ask AI” | The “Best jollof near me” card matches the generated kitchen cover. The grocery sign (“MY LADY AFRICAN”) and the suya plates look like real photos and are not flagged. | Swap only the jollof card for the BUKA photo linked above, then re-export. | Restaurant’s own photo, as above. |

`src/assets/images/harlem/hm-01.png` is generated and is **not on the page**. Newspaper text is nonsense (“AMERICA TALKS WAR”, a Charlotte Observer masthead mixed with a 9/11 picture). `images.ts` does not import it. Do not turn the old borough galleries back on without another pass. The live Harlem hub, `hm-06.png`, is a real photo of the Harlem–125th Street Metro-North sign and can stay.

## Reviewed and not flagged

### Marketing that is on the page

| Image | Where | Note |
| --- | --- | --- |
| `harlem/hm-06.png` | Network hub, Harlem | Real station photograph. Sign text is correct. |
| `queens/qn-06.png` | Network hub, Queens | Real street photo, wrong city. Readable signs say Block Thirty Seven and Joffrey Ballet, which is Chicago. Not flagged as AI. |
| `bronx/bx-06.png` | Network hub, The Bronx | Older street photo with a “BRONX” title and a `KDOGRAPHICS.TUMBLR.COM` credit. Not generated. |
| `staten/si-01.png` | Network hub, Staten Island | Ferry deck in snow. Looks like a phone photo. |
| `newjersey/nj-01.jpg` | Network hub, New Jersey | Night skyline from the water. Recognizable towers, no broken text. |
| `phone-explore.jpg` and siblings | Hero and Explore phones | Map UI plus the real BUKA egusi photo already in the directory. |
| `phone-jobs.jpg` and siblings | Explore phones, “Daily Vibe” slot | Meeting photo. The line “Jobs, money m…” is the caption cropped by the overlay, not broken letters inside the photo. |
| `bawo-mark.png`, wordmarks, `public/og-image-1200x630.png` | Header, social share | Designed lockup. The nut contains a small skyline, in the same family as the splash, but the type is clean and this is the brand mark. Not treated as a generated photograph. |
| `public/textures/earth-day.jpg` | WebGL particle field | Globe texture. No generator tags. |

### Businesses shown on `/businesses`

`nigerian_restaurants` has 24 rows. `is_active = false` is hidden (`mapRestaurant`). Fifteen active rows are shown. Thirteen have photos in `resource-images/restaurants/`. All thirteen were opened. They look like street photos, Google Street View stills, or real food photos. Several have Picasa in EXIF. Nkoyo’s file has `UserComment: {"key":"g6pro"}` and `Copyright: Copyright 2026`. None were flagged as AI.

Active rows with no photo: Ebe Ye Yie, Veronica’s Kitchen.

`community_resources` has 52 rows. Three have `image_url`:

- **BawoSocial** (`media/business-claims/1781117874732-c8ecf225-58fc-45de-8744-474621656342.jpg`): a flat design board (“CONCEPT 03 — WORDMARK + DIASPORA MAP”). Not a generated photograph.
- **Plated Heritage (seed)**: Unsplash `photo-1546069901-ba9599a7e63c`, a real overhead food bowl. The “(seed)” name marks demo copy. The photo is not AI.
- **NYC Well (seed)**: Unsplash `photo-1573497019940-60628c552cb2` returns 404. Could not be seen. Not flagged.

### Events shown on the directory

`external_events` has 1,158 rows. About 937 are still upcoming as of 30 Nov 2026 and would pass the site’s moderation filter. 264 of those have an image. Every one of those URLs is `img.evbuc.com`, `cdn.evbuc.com`, or `s1.ticketm.net` (the promoter or Ticketmaster file). None of the paths contain `ai`, `dalle`, `midjourney`, `flux`, or `placeholder`. UUID fragments that contain the letters `sd` were not treated as Stable Diffusion.

Those CDN files returned **HTTP 403** from this machine, so the 264 posters were not opened. They are not flagged. A fake flyer does appear inside `phone-events.jpg`, which is flagged above. That flyer is not a database row.

Older Unsplash and `iili.io` event images exist on expired rows (Shrine nights, a Stripe test event, La Cangri). They are outside the live window (`starts_at` before 30 Nov 2026) and are not on the directory list.

### In the repo, not shown

`IMAGES.testimonials` (ADORA.jpg, Emeka.jpg, Fatima.jpg), `IMAGES.events.highlights`, `IMAGES.placeholders`, `IMAGES.inApp`, `founding-member-background.png`, `hero-section.png`, and `phone-mockup.png` are not mounted by any page. The three portraits look like studio photographs. Founding-member and hero-section EXIF says Canva (`CreatorTool: Canva doc=DAFt9_8cIxw`). The unused borough folders (about 35 files) are not imported. Spot checks: `hm-01.png` is the AI newspaper above; `bk-04.png` is a real Manhattan Bridge photo watermarked `PRANCIER.COM`; `qn-07.png` and `bx-05.png` are the same real 7th Avenue subway photo.

## Unclear, not flagged as AI

- **Queens hub is Chicago.** `qn-06.png` is a real photo of the wrong skyline. A Brooklyn-style replacement was not proposed because it is not an AI flag.
- **Awo Nigerian Restaurant** uses a photo of a storefront signed “ACCRA RESTAURANT”. Real photo, wrong business.
- **Delicious African Orchards** (East New York) uses a photo of the Delicious Orchards market building. Real photo, wrong business.
- **Harlem Suya & Salad** uses a dining-room interior with a “LAGOS” mural. It looks photographed. It may be another restaurant.
- **Brand nut.** `bawo-mark.png` and the OG card share the splash’s skyline-in-a-nut motif. No generator metadata. Left as the logo.
- **Event posters.** 264 upcoming Eventbrite and Ticketmaster images were not viewable here (403).
- **Pexels and Unsplash HTML** from this machine returned 403 and 401. The page URLs and license lines above come from search snippets that quote “Free to use under the Unsplash License” or Pexels “Free”, including camera models where noted. The image files themselves were not re-downloaded.

## Verbatim errors

NYC Well seed image:

```
HTTP Error 404: Not Found
```

URL: `https://images.unsplash.com/photo-1573497019940-60628c552cb2?auto=format&fit=crop&w=800&q=80`

Eventbrite image CDN (three samples, including the Mehanata flyer proposed above):

```
curl: (22) The requested URL returned error: 403
```

Missing tables:

```
{"code":"PGRST205","details":null,"hint":"Perhaps you meant the table 'public.community_stats'","message":"Could not find the table 'public.community_groups' in the schema cache"}
```

```
{"code":"PGRST205","details":null,"hint":"Perhaps you meant the table 'public.circle_saves'","message":"Could not find the table 'public.circles' in the schema cache"}
```

A relative menu-photo path scraped from bukanewyork.com 404’d. The absolute funnel image used in the table did not:

```
HTTP/2 404
```

URL: `https://static-content.owner.com/pluto-otter/menu-photos/9380b300-43ce-4ab6-afb6-804326d2f07c.jpeg`

The funnel image returned `HTTP/2 200` and `content-length: 2664198`.
