# Design brief: שיר לרגע

## Design read
A one-page Hebrew sales site for a small Israeli business that writes and produces personal songs from a family's story. Visitors arrive on iPhone from WhatsApp and Facebook links. They need to feel the emotion first (a real-looking family moment), hear a sample within one scroll, see the three steps and the price, and tap WhatsApp.

Revision 2 (after the owner tested on an iPhone): the first version's paper-grain texture with a soft-light blend rendered as a gray wash on iOS and hid the text. It is gone. Every surface is now a flat solid color, sections alternate between cream, warm white and the brand dark, and the page uses warm photo-real imagery, following the patterns of successful personalized-song gift sites (strong emotional hero photo, sample cards with a photo and a big play button, photo tiles for occasions, a pinned WhatsApp button).

## Concept spine
"The moment they hear it." Every image is a person reacting to a song or a family celebration: the grandmother with her hand on her heart in the hero, the three sample moments, the occasion tiles, the grandfather in headphones at the close. The brand dark (#2B2622) frames the emotional peaks (hero, prices, closing card, footer); cream and warm white carry the reading sections.

## Delivery tier
Editorial. Static page, one Worker, no client data fetching. Interactivity is limited to the custom audio players, the FAQ accordion and a pinned WhatsApp bar on mobile.

## Animation mode
Animation mode: non-animated — user picked Non-animated (static, clean, fast page) in the fixed brief. Only hover and press feedback on controls, all disabled under prefers-reduced-motion. No scroll reveals, no entrance motion.

## Locked palette
The user supplied the brand colors explicitly, which overrides the default ban on cream and clay palettes.

| Token | Hex | Use |
|---|---|---|
| cream | #F6F1EA | samples, occasions, page base |
| paper | #FFFDF9 | how it works, FAQ, closing section, cards |
| dark | #2B2622 | hero, prices, closing card, footer, body text |
| terra | #C9785B | decorative accents only (dashed lines, waveform, card ring) |
| terra-strong | #B05A3A | every filled button, play buttons, prices (white on it 4.81:1, it on paper 4.73:1) |
| terra-ink | #8F4A33 | small accent text on light surfaces (5.37:1 on terra-tint) |
| ink-soft | #5E5853 | secondary text (6.24:1 on cream, 6.90:1 on paper) |
| on-dark-soft | #D9CFC4 | secondary text on dark (9.74:1) |
| on-dark-accent | #E8A88D | icons and accents on dark (7.42:1) |

No textures, no blend modes, no translucent page backgrounds. `color-scheme: light only` on the root plus the matching meta tag, so system dark mode changes nothing. Text on photos sits on a dark gradient of at least 78% opacity.

## Locked type
Rubik variable 400 to 700, self-hosted woff2 in two subsets (Hebrew, Latin). Fallback stack: "Rubik Fallback" (local Arial scaled to Rubik's width, so nothing moves when Rubik loads), "Arial Hebrew", "Segoe UI", Arial, sans-serif. Display weight 700, body 400, line-height 1.6 for Hebrew body copy.

## Combinatorial pick
- Light mode with dark emotional bands
- Surface: flat solid colors, soft card shadows
- Type: rounded grotesk (Rubik), big display sizes (hero 40 to 72px)
- Hero: photo-led. Mobile: full-bleed photo fading into the dark band with the title over the fade. Desktop: copy on the right, a rounded 4:5 photo on the left with a "now playing" chip.
- Spine: people hearing their song
- Second-read moment: the oversized ₪199 numeral in the pricing card

## Section plan
1. Hero: headline, one explanatory line, WhatsApp button, secondary link to how it works.
2. Sample players: three custom players, note that names are invented and that AI tools were used.
3. How it works: three steps on a staff, numerals ascending right to left.
4. Pricing: personal song (launch ₪199, regular ₪249), song and clip (launch ₪379, regular ₪449, clip sample coming soon), express strip (+₪100).
5. Occasions: six icons with one line each.
6. FAQ: six items in a native details accordion.
7. Final CTA band and footer with the AI disclosure.

### Inner pages
/bar-mitzva (parents of a bar or bat mitzvah child), /saba-savta (a birthday or gift for a grandparent from the whole family) and /hatuna (couples, parents and friends before a wedding, and wedding anniversaries) share one template, `components/site/landing-page.tsx`: hero, one fitting sample player, three uses, what to tell us, how it works, pricing, a short FAQ, closing card, a small link home. /hatuna also has a plain two-column list of who gives the song (`who`), four uses instead of three, and its own photo in the closing card; all three are optional fields, so the other pages are unchanged. Steps, prices and shared questions are the home page's own components and constants. Each page has its own WhatsApp first messages, title, description, social card and canonical link. The matching occasion tiles on the home page (weddings and anniversaries both lead to /hatuna) link to them with a small pill in the top corner, clear of the faces.

The free verse and chorus are for the first ten customers. Every place that mentions them says so: hero note, step 2, prices, FAQ, closing card, link preview.

No testimonials, ratings, customer counts, email address or owner name anywhere.

## Asset plan
- Photos (generated, photo-real, no text, no real people): hero grandmother with daughter and grandson; three sample cards (bar mitzvah boy with family, grandmother's 80th birthday with grandchildren, groom singing to the bride); hero photos of the inner pages (the bat mitzvah dance and the grandparents on the balcony, from the same originals as their tiles; a first dance under string lights for /hatuna); a couple at the breakfast table for the closing card of /hatuna; six occasion tiles (bat mitzvah dance, birthday candles, bride walking with her father, couple dancing at home, grandparents listening on a balcony, kindergarten teacher farewell); closing card grandfather in headphones with family. WebP in public/assets/photos.
- Logo mark and favicons: cropped from the brand's own profile picture.
- Audio: three sample songs served from the Higgsfield CDN (Range requests supported for iOS Safari).
- Social card and cover: composed in HTML with Rubik and the hero photo, hosted on the CDN.

## CTA inventory
Each CTA is its own component.
- HeroWhatsApp: filled terracotta pill, WhatsApp glyph.
- HeroHowLink: underlined text link with a travelling arrow.
- HeroSampleChip: "now playing" chip on the hero photo, jumps to the samples.
- ListenPill: outline pill in the mobile header, jumps to the samples.
- HeaderWhatsApp: compact filled pill in the sticky desktop header.
- OrderSongButton: filled pill with an arrow disc.
- OrderClipButton: outline pill with a dark flood on hover (the one rationed effect).
- ClosingWhatsApp: large filled pill in the closing card.
- StickyWhatsApp: mobile-only bar pinned to the bottom once the hero has scrolled away.

All WhatsApp CTAs open the same WhatsApp chat with a prefilled first message. The messages are in `src/content.ts` (home) and `src/content-pages.ts` (inner pages).

## Radius rule
Cards 22 to 28px, photos 20 to 28px, buttons and tags full pill, round play and step markers. Nothing square.
