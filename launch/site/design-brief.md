# Design brief: שיר לרגע

## Design read
A one-page Hebrew sales site for a small Israeli business that writes and produces personal songs from a family's story. Visitors arrive on iPhone from WhatsApp and Facebook links, often sent by a relative. They need to hear a sample within one scroll, understand the three steps, see the price, and tap WhatsApp. The tone is warm and plain, like a family songbook, not an agency.

## Concept spine
Family songbook. Five-line music staff rules run through the page as the structural motif: behind the hero, under the sample list, carrying the three step numerals, and beside each occasion icon. Terracotta notes are the only ornament.

## Delivery tier
Editorial. Static page, one Worker, no client data fetching. Interactivity is limited to the custom audio players, the FAQ accordion and a floating WhatsApp button on mobile.

## Animation mode
Animation mode: non-animated — user picked Non-animated (static, clean, fast page) in the fixed brief. Only hover and press feedback on controls, all disabled under prefers-reduced-motion. No scroll reveals, no entrance motion.

## Locked palette
The user supplied the brand colors explicitly, which overrides the default ban on cream and clay palettes.

| Token | Hex | Use |
|---|---|---|
| cream | #F6F1EA | page background |
| ink | #2B2622 | text (13.3:1 on cream) |
| terra | #C9785B | accent fills, CTA background, big numerals |
| terra-ink | #8F4A33 | small accent text (5.85:1 on cream) |
| ink-soft | #5E5853 | secondary text (6.24:1 on cream) |
| ink-on-terra | #221E1B | small text on terracotta (4.98:1) |
| panel | #FCFAF6 | cards |
| terra-tint | #F3E6DD | eyebrow pills |

White text sits on terracotta only at 19px/700 or larger (3.32:1, AA large).

## Locked type
Rubik variable 400 to 700, self-hosted woff2 in two subsets (Hebrew, Latin). Fallback stack: "Arial Hebrew", "Segoe UI", Arial, sans-serif. Display weight 700, body 400, line-height 1.6 for Hebrew body copy.

## Combinatorial pick
- Light mode: Pristine Light on cream
- Surface: tactile paper grain (soft-light tile)
- Type: rounded grotesk (Rubik)
- Hero: editorial offset (copy on the right, tilted paper plate with the illustration on the left at desktop; stacked on mobile)
- Spine: family-songbook staff lines
- Second-read moment: the oversized ₪199 numeral in the pricing card

## Section plan
1. Hero: headline, one explanatory line, WhatsApp button, secondary link to how it works.
2. Sample players: three custom players, note that names are invented and that AI tools were used.
3. How it works: three steps on a staff, numerals ascending right to left.
4. Pricing: personal song (launch ₪199, regular ₪249), song and clip (launch ₪379, regular ₪449, clip sample coming soon), express strip (+₪100).
5. Occasions: six icons with one line each.
6. FAQ: six items in a native details accordion.
7. Final CTA band and footer with the AI disclosure.

No testimonials, ratings, customer counts, email address or owner name anywhere.

## Asset plan
- Hero illustration: generated family seen from behind on a sofa listening to a radio, no recognizable people. Two webp sizes (900, 1600).
- Occasion icons: six slices from one generated line-icon sheet, multiplied onto the cream.
- Paper grain tile: generated, normalized gray, soft-light blend.
- Logo mark and favicons: cropped from the brand's own profile picture.
- Audio: three sample songs served from the Higgsfield CDN (Range requests supported for iOS Safari).
- Social card and cover: composed in HTML with Rubik over the hero illustration, hosted on the CDN.

## CTA inventory
Each CTA is its own component.
- HeroWhatsApp: filled terracotta pill, WhatsApp glyph.
- HeroHowLink: text link with a travelling arrow.
- ListenPill: outline pill in the header, jumps to the samples.
- OrderSongButton: filled pill with an arrow disc.
- OrderClipButton: outline pill with a flood fill on hover (the one rationed effect).
- ClosingWhatsApp: cream pill on the terracotta band, lifts on hover.
- FloatingWhatsApp: mobile-only round button after the hero leaves the viewport.

All WhatsApp CTAs open https://wa.me/972552812632 with the prefilled message "היי, הגעתי מהאתר ואשמח לשמוע על שיר אישי".

## Radius rule
16px for cards and panels, full pill for buttons and tags, 6px for small chips. Nothing square except the staff lines.
