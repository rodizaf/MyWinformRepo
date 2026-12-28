# Improving every public page (שיר לרגע + MomentKeepsakeCo)

Research date: 2026-12-28. Topic id prefix: `pages-`.

**How to read the evidence**
- `[S]` = I only saw a search-result snippet or summary. No external page could be opened from this session (WebFetch is blocked for every host tried, including shirlarega.higgsfield.app and support.google.com). Treat every `[S]` as "check on the screen before relying on it".
- `[F]` = I opened the file in our own repo, or measured our own video.
- `[I]` = my inference.
- The live site was NOT opened. Everything about it comes from the source copy in `launch/site`.
- A search answer summarises several pages at once, so in a few lines the listed URL is the most likely source of the sentence and not a page I could match word for word.
- Most 2026 "platform" numbers come from vendor blogs. Where two studies disagree, both are listed.

---

## 0. Ranking by impact

| # | Change | Who | His time | Why it is ranked here |
|---|---|---|---|---|
| 1 | Show the customer something before payment (a verse and a chorus), and write "קודם רואים את המילים, אחר כך משלמים" on the site, in WhatsApp and in the bios | He decides, the assistant writes | 5 min | The closest Israeli competitor lets people hear the whole song before paying, at a lower price. We ask for payment first and say it cannot be cancelled |
| 2 | Rebuild the three reels: lyrics synced to the singing, name sung early, the AI line moved out of the area the apps cover | Assistant | 0 | Today one still photo runs for 27 seconds, the last third is an ending card, and the AI line sits where the apps draw the caption |
| 3 | Replace the six AI-still posts planned for January with short sung reels | Assistant | 0 | An account with almost no followers lives on non-followers, and reels reach more of them |
| 4 | Site: a real sample clip or no clip package, a "why not do it alone" answer, the lyrics as text, a "story in, lyrics out" example | Assistant | 5 min to approve | Replaces the reviews we do not have |
| 5 | Instagram: WhatsApp button, second link straight to WhatsApp, 3 pinned posts, 4 highlights | He, phone | 15 min | One tap to the place where orders happen |
| 6 | Keep every AI switch on; Facebook "AI-generated Page" if it appears | He, phone | 1 min per post | Unlabeled realistic AI is cut from recommendations since 2.12.2026 |
| 7 | Automatic first reply in Instagram and Facebook messages | He, PC | 10 min | Every post says "שלחו שיר", and today nobody answers until he sees it |
| 8 | A different ready message per source, so we know where people come from | Assistant | 0 | Without it the 31.1 review has no data |
| 9 | Etsy Share & Save, before 4.1 | He, PC | 5 min | Refunds the Etsy fee on every sale that comes from our own pins |
| 10 | Etsy: 3 sections, FAQ, About photos and process video | He, PC | 25 min | Shop with zero reviews has to look finished |
| 11 | Pinterest: 3 pins a week in one sitting, videos first | He, PC | 15 min a week | The only free channel for the Etsy shop with a long tail |
| 12 | Site title, description, sitemap, Search Console, one page per occasion | Assistant, plus 10 min on PC | 10 min | Slow, but costs nothing |

Not worth doing now: Google Business Profile (not eligible), own domain, paid ads, chasing Star Seller, trial reels, posting at an "ideal hour".

---

## 1. The finding that changes the pages: what others show before payment

| Service | What the page promises | Price | Source |
|---|---|---|---|
| ספר במתנה | "שומעים את השיר המלא בשתי גרסאות, לפני שמשלמים". Song with an animated clip for the whole song. Shows 4.9 from 200+ reviews (their own site, mostly about books) | ₪179 song, ₪199 song and clip | https://sefer-bematana.co.il/%D7%A9%D7%99%D7%A8-%D7%91%D7%9E%D7%AA%D7%A0%D7%94 `[S]`, reviews: https://sefer-bematana.co.il/reviews `[S]` |
| Bless You | First song in every account is a free trial (sample of about 15 seconds), ready in 2 to 3 minutes | ₪39 for two songs with clips | https://blessyou.co.il/song `[S]`, https://blessyou.co.il/prices `[S]` |
| Kleep | Self-service | ₪29.90 | https://kleep.art/he/docs/gift `[S]` |
| YourSong | Questionnaire, song by email in 72 hours, 24 in express | ₪179, express ₪218 (another page of theirs shows ₪229) | https://your-song.co.il/ `[S]` |
| סונגאי | Two songs to choose from | ₪350 song, ₪500 with clip | https://songai.co.il/ `[S]` |
| Abroad | Several services let you hear a preview and pay only for the full song | from about $20 | https://tunedforyou.com/en/blog/best-personalized-song-company-2026 `[S]`, vendor blog |

Our page `[F]` (`launch/site/src/content.ts`, `pricing.tsx`): ₪199, then ₪249; clip ₪379, then ₪449; "התשלום מראש, בביט"; "אחרי שמתחילים לעבוד אי אפשר לבטל"; no reviews; under the clip package it says "בקרוב: דוגמה לקליפ".

Reading it as a stranger `[I]`: a new business with no reviews asks for more money than a business with reviews, earlier, and with less to see. Changing the order fixes most of this without lowering the price.

**Recommended flow (his decision):**
1. Customer sends the story (voice notes are fine).
2. We send one verse and a chorus, free.
3. He pays, we finish the lyrics, he approves them, two versions arrive.

Why lyrics and not audio: lyrics cost nothing. Suno Pro has 20 downloads a month and every WhatsApp order already uses two (see the existing Etsy report, risk 4). Risk: someone takes the verse and makes the song elsewhere. Accept it for the first ten customers, and count how often it happens.
It also fits the current limit: he may talk to customers and send a free verse before opening עוסק פטור, but he does not take money.

More competitors, including Sound Check (₪119, two versions and a human check), are in `il_competitors.md` in this folder. It reaches the same conclusion independently: the weak point is the risk for the buyer, not the price.

What honestly differs from the ₪39 and ₪179 services `[I]`: a person on WhatsApp who asks questions, edits the words and checks how each name is pronounced. This has to be written on the page, because today it is spread over the FAQ.

---

## 2. Site: https://shirlarega.higgsfield.app

Source: `launch/site`. All edits are the assistant's, in `content.ts`, `pricing.tsx`, `app-meta.json`, `__root.tsx`.

### What is good and stays
Mobile first, samples right after the hero, price visible, full AI disclosure, sticky WhatsApp button, one sample at a time, server-rendered page, `lang="he"`, alt texts, canonical. `[F]`

### What is missing, with the exact change

**2.1 Payment before anything is seen.** See section 1. If he approves:
- Step 2 title: `רואים את המילים לפני שמשלמים`
- Step 2 text: `מהסיפור שלכם אנחנו מכינים בית ופזמון, בלי תשלום ובלי התחייבות. אהבתם? משלמים, ואנחנו משלימים את המילים ושולחים אותן לאישור.`
- Hero points: `קודם רואים את המילים`, `2 גרסאות לבחירה`, `מוכן תוך 3 ימי עבודה`
- FAQ "איך משלמים?": `קודם אתם מקבלים בית ופזמון, בלי תשלום. אם אהבתם, משלמים בביט ואנחנו ממשיכים.`
- The word "מראש" in the prices lead has to go too.

**2.2 The clip package has no sample.** ₪379 with "בקרוב: דוגמה לקליפ", while a competitor shows song and animated clip at ₪199. Either build one 40-second sample clip from AI-made "family photos" and label it, or hide the package until there is one. Recommendation: hide today, return it with the sample. Assistant.

**2.3 New FAQ item**
> **למה לא לעשות שיר לבד באתר של AI?**
> אפשר, ויש אתרים שמכינים שיר תוך כמה דקות ובפחות כסף. אצלנו יש אדם בדרך: שואלים אתכם על הסיפור, עורכים את המילים, בודקים שהשמות נשמעים נכון ומקשיבים לכל שיר לפני שהוא נשלח. חשוב לכם שזה יישמע כמו המשפחה שלכם? כתבו לנו.

**2.4 Proof without reviews.** I found no research-grade test of what works without testimonials (the search returned vendor blogs only, https://heyly.io/blog/build-website-trust-without-reviews `[S]`). They agree on work examples, a named real person and no invented proof. For us:
- "הסיפור ששלחו, השיר שיצא": three WhatsApp-style lines on one side, the four lyric lines made from them on the other. Label: `דוגמה. הסיפור והשמות בדויים.`
- The full lyrics under each sample, opened with a tap. The texts already exist in `launch/ערכת השקה שיר לרגע ו-Etsy.md`.
- One paragraph "מי עומד מאחורי זה" with a first name and one real sentence, or a short voice note. **This is his decision**: the design brief says the owner's name appears nowhere. A face is not required.
- After every real order: ask for a written review and written permission to publish. Never before that.

**2.5 One message for two packages.** Both order buttons open the same text, "היי, הגעתי מהאתר ואשמח לשמוע על שיר אישי" `[F]`. Change to:
- Song: `היי, הגעתי מהאתר ואשמח להזמין שיר אישי`
- Clip: `היי, הגעתי מהאתר ואשמח לשמוע על שיר וקליפ`
- The site reads a source from the address (`?m=ig`, `?m=fb`, `?m=tt`) and changes "מהאתר" to "מהאינסטגרם", "מהפייסבוק", "מהטיקטוק". No cookies, no account, and the source is written in the chat itself.

**2.6 Title, description, link preview.** Today the tab says "שיר לרגע | שיר אישי מהסיפור שלכם" and the link preview says only "שיר לרגע" `[F]`. The word מתנה is missing. Competitors put "שיר אישי במתנה" in the title (https://blessyou.co.il/song `[S]`).
- Title (46 characters): `שיר אישי במתנה בעברית, מהסיפור שלכם | שיר לרגע`
- Preview title (28): `שיר אישי במתנה, מהסיפור שלכם`
- Description (148): `שיר אישי לבר ובת מצווה, ליום הולדת, לחתונה או לסבא וסבתא, עם השמות והזיכרונות שלכם. מאשרים את המילים ומקבלים 2 גרסאות. נוצר בעזרת AI ובעריכה אנושית.`
- Eyebrow above the headline: `שיר אישי במתנה, בעברית` instead of `שיר מקורי, רק בשבילכם`.

**2.7 One page per occasion.** `/bar-mitzva`, `/savta`, `/hatuna`, each with its own sample first, its own title and its own WhatsApp text. סונגאי already has a separate bar mitzvah page (https://songai.co.il/song-type/presentation-bar-bat-mitzvah/ `[S]`). Also gives each reel a matching page. Assistant.

**2.8 Structured data.** The page has FAQPage markup only. Google stopped showing FAQ results for all sites on 7.5.2026, and the markup can stay (https://www.searchenginejournal.com/google-drops-faq-rich-results-from-search/574429/ `[S]`). Do not invest more in it. Never add rating markup without real reviews.

**2.9 robots.txt and sitemap.xml** are not in the source copy of `public/` `[F]`; the platform may generate them, so check on the live site. Then he opens Search Console on the PC (10 min, free) and the assistant adds the verification tag.

**2.10 Analytics.** Nothing is installed in the source copy `[F]`. Free option: Google Analytics 4. Its enhanced measurement records clicks on links that leave the site, without code (https://support.google.com/analytics/answer/9216061 `[S]`), so a wa.me tap should be counted `[I]`. It does not record which button was tapped (https://clickport.io/blog/track-outbound-links-ga4 `[S]`). It uses cookies, so it goes in together with the privacy text in 2.11. Until then the source text in 2.5 is enough.

**2.11 Legal texts, to be checked by a professional, not decided here**
- The footer has no business name, number or address `[F]`. Sources on section 14ג say a distance seller must disclose the name, ID or business number, address and the cancellation terms (https://www.nevo.co.il/law_html/law00/70305.htm, https://www.ziko.co.il/blog/hok-hagana-tzarchan `[S]`). Add them when the עוסק פטור file opens, and ask the accountant which address can be used, since it is probably his home.
- "אי אפשר לבטל": the exception for goods made specially for the customer exists (https://www.biroclick.co.il/articles/consumer-protection-section-14g `[S]`), but whether a digital song counts is not settled in what I found. Already on the open list; do not change the wording until answered.
- Privacy: guides say Amendment 13 has no exemption for small businesses and requires telling people what is collected and why (https://designplusmore.co.il/magazine/privacy-policy-2026 `[S]`). We collect family stories and photos, some of children. A short page is reasonable. The assistant drafts, a professional checks.
- Accessibility: guides say עוסק פטור is exempt from the adjustments, but disagree on the threshold and on whether a statement is still needed (https://powerads.ai/blog/landing-page-accessibility-israel, https://ronen-web.com/accessibility-statement-requirement/ `[S]`). A short statement costs nothing.

**2.12 Own domain: later.** .co.il is roughly $25 to $65 for the first year (https://domainoffer.net/tld/co.il?page=1 `[S]`), which is about half a month's budget to more than all of it. One blog says Higgsfield allows an own domain only from the Plus plan (https://aliteq.com/higgsfield-website-cost `[S]`). After the first sales.

**2.13 Google Business Profile: do not open.** Google requires in-person contact with customers and lists online-only businesses as not eligible (https://support.google.com/business/answer/13763036 `[S]`). So Google reviews are not available as a review source.

---

## 3. The reels: what we measured in our own files

Files: `launch/social/reels/reel_1_barmitzvah.mp4`, `reel_2_savta80.mp4`, `reel_3_wedding.mp4` `[F]`.

| Measured | Value | Problem |
|---|---|---|
| Length | 27.0 s each | Fine |
| Picture | One AI still for 27 s, only the waveform moves | No reason to keep looking |
| Texts | Hook 0 to 6.25 s, one lyric line 6.25 to 18.75 s, logo and button 18.75 to 27 s | About a third of the video is an ending card. The viewer reads one line while many are sung |
| Button "שלחו לנו שיר בהודעה" | y = 1500 to 1603 of 1920 | On the edge of the covered area, partly hidden by the stricter estimates |
| AI disclosure | y = 1635 to 1699, small | Inside the covered area by every estimate found, so it is probably not seen. The app label and the caption still disclose |
| First second of sound | Reel 2: -26 dB, reel 3: -31 dB, against about -17 in the next second | A nearly silent start in the most important second. Reel 1 is fine |
| Loudness | -17 to -19 LUFS | A little quiet |

Safe areas, no official numbers for organic posts: TikTok bottom 320 to 380 px (ads: up to 660) and right about 140 px (https://www.krumzi.com/tools/safe-zone-checker, https://postplanify.com/tools/tiktok-safe-zone-checker, https://adaptlypost.com/blog/social-media-safe-zones-2026-complete-guide `[S]`); Instagram bottom about 300 to 350 px, and 35% only in Meta's ad spec (https://www.inro.social/tools/instagram-reels-safe-zone-checker `[S]`). So all text should sit between y = 250 and y = 1500, and 150 px from the right edge.

**Spec for the next version (assistant):**
- Second 0: a sung line with the name. No intro.
- Words appear one line at a time, in sync with the voice.
- Hook text stays 2 to 3 seconds, then shrinks to one line at the top.
- Three or four different pictures or motion clips, not one. Prefer handwriting, a phone with voice notes, objects and hands over AI families.
- "שיר לדוגמה, נוצר בעזרת AI" visible at the top for the whole video, not at the bottom.
- Ending card 2 seconds at most.
- Do not re-upload the live bar mitzvah post. The new version goes up as a different reel with a different line.

### Length: the studies disagree
- Socialinsider, 9.77M brand reels, first half of 2026: 45 to 60 s had the highest median views, 30 to 60 s the best reach rate. Accounts from 1,000 followers (https://www.socialinsider.io/blog/instagram-reels-length/ `[S]`). Another Socialinsider article names 60 to 90 s for engagement, so even they do not agree with themselves.
- Buffer, 2.7M reels, January to August 2026, each account against its own average: 90 s to 3 min best, about 7% above average, over 3 min worst. Buffer says lengthening a reel does not cause this (https://buffer.com/resources/instagram-reels-length/ `[S]`).
- Metricool 2026: average reel watch time is 8.5 s (https://www.netinfluencer.com/instagram-views-up-27-percent-in-early-2026-as-publishing-increases-report-finds/ `[S]`).
- Nobody measured accounts under 1,000 followers.

Decision: 25 to 45 seconds, and the name must be sung before second 8. Once a month try one full verse and chorus of 60 to 90 seconds.

### Hooks: no data on wording
The one large open dataset (YouTube Shorts, 1.04M plays) shows 94.5% still watching at 1 s and 67.9% at 3 s, and says no study links the content of the first frame to retention (https://reelsbot.co/blog/first-three-seconds `[S]`). I found nothing comparing questions with statements. So test: same song, two openings, a week apart.

Hooks to test, all true for a sample:
1. `ככה נשמע שיר לבר מצווה עם השם שלו`
2. `שלחו לנו שלוש הודעות קוליות. זה מה שיצא` (only on a video marked as a sample)
3. `אותן מילים, שתי גרסאות. איזו הייתם בוחרים?`
4. `מה קונים לסבתא שיש לה הכל?`
5. `ה-AI כתב "ילד מיוחד". ככה תיקנו`
6. `שלומית או שולמית? בשיר זה הבדל גדול`
7. `כמה עולה שיר אישי, ומה מקבלים`

---

## 4. The first 9 posts

Current plan `[F]`: posts 1 to 3 are reels, 4 to 9 are single AI photos. For accounts under 10,000 followers Fanpage Karma found reels reach about three times as many non-followers as carousels (https://www.fanpagekarma.com/insights/instagram-format-reach/ `[S]`). Buffer also finds reels ahead on non-followers (https://buffer.com/resources/instagram-reach-engagement-analysis/ `[S]`). Socialinsider disagrees on total views, where carousels win (https://www.socialinsider.io/blog/social-media-statistics-2026/ `[S]`). For a page with 0 to 7 followers the non-followers are the whole audience, so: reels.

Someone who arrives at the grid should understand in nine squares what it is, how it sounds, how it works, what it costs, and that it is AI.

| # | Post | Format | Job | Material |
|---|---|---|---|---|
| 1 | Bar mitzvah (live) | Reel | Sample | Exists |
| 2 | From three voice notes to a sung line. **Pin** | Reel, 30 s | How it works | New, from existing songs |
| 3 | סבתא, 80 | Reel, new edit | Sample | `savta80_he_*` |
| 4 | Same words, two versions, which one? | Reel | Comments | `barmitzvah_he_A.mp3` and `_B.mp3` exist |
| 5 | Wedding | Reel, new edit | Sample | `wedding_he_suno.mp3` |
| 6 | "כן, זה AI": one line before and after editing | Reel | Trust | New |
| 7 | שלומית או שולמית: checking the name | Reel | What we do that a machine does not | New |
| 8 | What you get and the price. **Pin** | Carousel, 4 cards | Answers "כמה עולה" | New |
| 9 | יום המשפחה 7.2, order until 1.2 | Reel | Date | Text exists, post 7 in the plan |

Pin 2, 8 and the strongest sample. Up to three posts can be pinned (reported by TechCrunch when it launched, seen as `[S]`; check in the app).
The five questions for grandparents and the שבת שירה post are good texts. Keep them for Facebook, where a photo with text is fine.

**Frequency.** Buffer: 3 to 5 posts a week on Instagram, more than double the follower growth of 1 to 2, and the authors warn that this is a correlation (https://buffer.com/resources/how-often-to-post-on-instagram/ `[S]`). TikTok: 2 to 5 a week (https://eksis.io/blog/how-often-to-post-on-social-media `[S]`, quoting Buffer).
Realistic: **3 a week, the same video in all three networks**, prepared in one evening and scheduled. The current plan has one post in each of the first two weeks, which is thin. Never less than one a week.

**Scheduling.** Instagram and Facebook: Meta Business Suite on the PC. TikTok: TikTok Studio, where sources disagree on a window of 10 or 30 days (https://buffer.com/resources/how-to-schedule-tiktok-posts/ `[S]`). Check once that the AI switch is available in the scheduler. If it is not, publish from the phone.
Metricool is connected to the assistant, but today it is linked to a different Instagram account and not to shirlarega (checked read-only on 28.12) `[F]`. Do not post through it. Its free plan is one brand and 20 posts a month (https://freestack.tools/tools/metricool `[S]`).

---

## 5. Instagram

**Search.** Instagram's own explanation: the typed text is the most important signal, matched to usernames, bios, captions, hashtags and places, and keywords belong in the caption, not in the comments (https://about.instagram.com/blog/announcements/break-down-how-instagram-search-works `[S]`, a page of about five years; newer: https://transparency.meta.com/features/explaining-ranking/ig-search/ `[S]`). Guides add on-screen text and speech; not confirmed.
**Google.** Public posts of professional accounts are indexed since 10.7.2025, and there is a switch in the privacy settings (https://creatorflow.so/blog/instagram-reels-google-search/ `[S]`).
**Hashtags.** Maximum five per post since December 2025, and Mosseri says they do not raise reach (https://www.socialmediatoday.com/news/instagram-implements-new-limits-on-hashtag-use/808309/ `[S]`). Our captions use four, so nothing to fix.
**Ranking.** Watch time, likes per reach, sends per reach. Sends matter more for people who do not follow (https://buffer.com/resources/instagram-algorithms/ `[S]`). The goal of a post is that a mother sends it to her sister, so the caption can ask for exactly that: `מכירים מישהי שחוגגת בר מצווה השנה? שלחו לה.`

**What to change**

| What | Exact change | Who, minutes |
|---|---|---|
| WhatsApp button | עריכת פרופיל, אפשרויות יצירת קשר, WhatsApp Business (https://faq.whatsapp.com/647574060315065/ `[S]`). Remove phone and email there, otherwise other buttons show too | He, phone, 3 |
| Second link | "כתבו לנו בוואטסאפ" with the prepared Instagram message. Up to five links are allowed (https://www.meta.com/help/subscriptions/29142271265407659/ `[S]`) | He, phone, 2 |
| Bio line 3 | Only if he approves section 1. 131 characters of 150, below | He, phone, 2 |
| Highlights | 4: שירים לדוגמה, איך זה עובד, מחירים, שאלות. The assistant makes the stories and covers | He, phone, 8 |
| First line of every caption | Starts with the search phrase: שיר לבר מצווה, מתנה לסבתא, שיר לחופה | Assistant |
| Name of the original audio | `שיר לבר מצווה, שיר לרגע`. A named audio appears in audio search, and may be renamed only once (https://thepreviewapp.com/how-to-change-original-audio-name-instagram-reels/, https://pallyy.com/help/instagram-reel-audio `[S]`) | He, phone, 1 per reel |
| Trial reels | Not available yet: sources say 200 followers for a professional account (https://runmimi.com/blog/trial-reels-requirements `[S]`) | Nobody |

```
שיר אישי בעברית, מהסיפור שלכם
לבר ובת מצווה, חתונות וימי הולדת
קודם רואים את המילים, אחר כך משלמים
נוצר בעזרת AI. שלחו "שיר" בהודעה
```

**Automatic reply.** Meta Business Suite, Inbox, Automations. Free. Custom keywords allow up to five words, need an exact match and are set up on a computer only; if a preset reply also fits, it is sent instead of the keyword reply (https://www.facebook.com/business/help/395965998733706 `[S]`). Blogs add that keyword replies go out only after about 15 minutes (https://creatorflow.so/blog/instagram-built-in-automation/ `[S]`). So turn on only **Instant reply**, for Instagram and Messenger. He, PC, 10 min.

> היי, תודה שכתבתם ל"שיר לרגע"!
> שירים לדוגמה ומחירים: https://shirlarega.higgsfield.app
> למי השיר, ומתי האירוע? אני חוזר אליכם אישית.

---

## 6. AI labels and reach

- **Meta, since 2.12.2026.** Realistic AI images, video and audio without a label are not recommended on Instagram and Facebook until a label is added. Meta says the label itself does not reduce distribution (https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/, https://petapixel.com/2026/12/03/ai-generated-photos-that-look-real-now-require-a-label-on-instagram/ `[S]`). A realistic AI voice counts, so our reels need it even without AI people `[I]`.
- **Facebook Page label.** Pages that regularly show AI-made people should turn on "AI-generated Page". Pages that do not may get less reach. Pages that only use AI tools do not need it (https://www.relevantaudience.com/meta/facebook-instagram-unlabelled-ai-content-recommendations/, https://www.medianama.com/2026/12/223-meta-limit-unlabelled-ai-content-instagram-facebook/ `[S]`). Our page shows AI families, so turn it on if the switch appears.
- **Instagram profile label.** For a profile that features an AI-made person; using AI tools is not enough (https://creators.instagram.com/blog/ai-generated-profile-label `[S]`). Not a clear match for us. Turn it on only if Instagram asks.
- **TikTok.** Label required on realistic AI. Users have a slider to see less AI (https://techcrunch.com/2025/11/18/tiktok-now-lets-you-choose-how-much-ai-generated-content-you-want-to-see/ `[S]`). I found no reliable measurement of the effect on labeled videos. Also turn on commercial content, Your brand: TikTok's help describes it for any post that promotes a product (https://ads.tiktok.com/resources/help/article/how-to-turn-on-the-commercial-content-disclosure-setting-in-tiktok `[S]`), and one blog quotes TikTok that it does not change recommendations (https://shadowbanchecker.com/blog/tiktok-paid-partnership-reach `[S]`).
- **Pinterest.** "AI modified" label on images, and people can choose to see fewer AI pins in categories such as art. One source says video pins are not covered (https://www.postreadygo.com/blog/pinterest-ai-labels, https://skuto.app/guides/see-fewer-ai-pins-pinterest/ `[S]`).

Practical conclusion `[I]`: use fewer AI-made faces. Lyrics, handwriting and voice notes show the product better, and move us away from the look people now filter out.

---

## 7. Facebook page

Bezeq report 2026, adults: Facebook 71% (down from 77%), Instagram 60%, TikTok 45% (up from 35%) (https://www.tgspot.co.il/bezeq-report-2026/, https://www.gadgety.co.il/373763/bezeq-internet-2026 `[S]`). The Israel Internet Association gives higher numbers with another method (https://www.isoc.org.il/sts-data/social-media-usage-survey-2026 `[S]`). Facebook is still the widest network for parents and grandparents, and it is also what a group member opens when he comments.

- Fill all details: services with prices, hours, messaging, website. Guides say the details feed Facebook search (https://socialk.it/en/blog/optimize-facebook-business-page `[S]`). He, phone, 8 min.
- Pin the "what you get and the price" post. He, 1 min.
- Reviews: check in the page settings that reviews are on, so the first real customer has where to write. Not verified. He, 2 min.
- No link posts. Meta tested a limit of two link posts a month for pages without a paid badge, reported December 2025 (https://metadatareactor.com/blog/facebook-engagement-guide/ `[S]`, quoting TechCrunch). Upload the video itself and keep the link in the page details.
- Same reels, posted from the Instagram share screen now that the accounts are linked. Check on every post that the AI label came along `[I]`.

---

## 8. TikTok

- **Search.** Guides agree on three things that are read: the spoken words, the text on the screen and the caption, with the phrase first (https://unreposter.com/guides/tiktok-search-seo, https://getreeltok.com/guides/tiktok-seo `[S]`). No TikTok source confirms weights. So "שיר לבר מצווה" should be on the screen in the first second and be the first words of the caption.
- **Hashtags:** five at most (https://buffer.com/resources/tiktok-hashtags-data/ `[S]`).
- **Link in the bio:** needs 1,000 followers or a Verified Business Account (https://www.tiktok.com/support/faq_detail?id=7581821550328896012 `[S]`). The number in the bio is the right solution now. After opening עוסק פטור: Settings, Account, Business verification, up to 5 business days. Which Israeli documents are accepted: not found.
- Bio stays. Pin the sample with the most views.

---

## 9. WhatsApp Business

Existing file: `launch/whatsapp/הגדרת וואטסאפ עסקי.md`. The catalog, quick replies and labels there are fine. Changes:

**Opening message** (goes out on the first message, and again after 14 days without contact: https://faq.whatsapp.com/501866148528310/ `[S]`. It is switched off if Meta Business Agent is connected, so do not connect it). The current one does not ask for a date, does not say it is AI and has no sample. New one, if section 1 is approved:

> היי, הגעתם ל"שיר לרגע".
> למי השיר, ומתי האירוע? מספיקות שתי שורות או הודעה קולית.
> אשלח לכם בית ופזמון מהסיפור שלכם. אהבתם? רק אז משלמים וממשיכים.
> השירים נוצרים בעזרת AI, ואני עורך את המילים ומקשיב לכל שיר לפני שהוא נשלח.
> דוגמאות: https://shirlarega.higgsfield.app/#samples

- **Send fewer questions.** `/שאלון` has eight questions and two paragraphs. Send the first three now, and the rest after the customer liked the verse. Assistant writes `/התחלה`.
- **Quick reply `/תזכורת`**: do not send a reminder that was not agreed. Section 30א requires prior consent for advertising messages, with up to ₪1,000 per message without proof of damage (https://digitalwingsil.com/spam-law-israel-2026/ `[S]`), and I found no source that clearly allows one follow-up. Ask inside the chat instead: `רוצים שאזכיר לכם מחר?`
- **Labels.** Add the source: מאינסטגרם, מפייסבוק, מטיקטוק, מקבוצה, מהאתר. Up to 20 labels by one guide (https://www.wavesflo.com/blog/whatsapp-business-app-features `[S]`).
- **Catalog.** Add the sample cover as a second picture to each item, and hide the clip until there is a sample. Up to 10 pictures per item (same source).
- **Status.** Low value with no contacts. Once a week, the newest reel. Nobody is messaged.
- **Hours.** Set real hours, Sunday to Thursday evenings, and away message outside them.
- He, phone, 15 min for everything.

---

## 10. Etsy shop

Do not repeat: title, tags, photos and description are already handled by `launch/etsy_files/תיקונים לתוסף.txt`.

- **Share & Save, by Monday 4.1.** Etsy refunds part of the fee on orders that come from our own links: 6.5%, the full transaction fee, until 4.1.2027, then 4% (https://community.etsy.com/forum/announcements-290/topic/our-share-save-holiday-gift-to-you-190476/, https://www.etsy.com/seller-handbook/article/1187231088945 `[S]`). Shop Manager, Marketing, Share & Save, Join now. After that, copy listing links only from Listings, gear, Share, in the form momentkeepsakeco.etsy.com/... (https://help.etsy.com/hc/en-us/articles/16981332744087 `[S]`). On ₪109, 4% is about ₪4.36. Works only for links in our own channels, which includes our Pinterest. Whether every country is included: not found. **This replaces the "Share" instruction in the Pinterest part of the January plan.**
- **Sections:** `Custom Pet Portraits`, `Pet Memorial Gifts`, `Personalized Songs`. Open each one only when its listing is live. He, PC, 3 min.
- **About:** Etsy allows a video, up to five photos with captions, a story and shop members (https://help.etsy.com/hc/en-gb/articles/115015628487 `[S]`). Missing: photos and video. The assistant prepares three pictures of the process (photo in, sketch options, final check) with captions, and a silent process video. No portrait of him, by his choice. He, PC, 10 min.
- **FAQ**, ready to paste. He, PC, 7 min:

```
Is the portrait made with AI?
Yes. We create it with AI tools from your photo, then compare it with the photo and correct details before you see it.

How and when do I get my file?
You get a preview in Etsy Messages within 48 hours. The final file is ready to download from your Etsy order within 6 days of purchase. Nothing is shipped.

What photo should I send?
A clear photo in daylight, with both eyes and the ears visible, taken at the height of your pet. A phone photo is fine.

What if it doesn't look like my pet?
Tell us what is different. One revision is free, and we check the markings against your photo again.

What size can I print?
Up to 16x20 inches. The JPG is 4800 x 6000 pixels.
```
- **Star Seller: ignore.** By current guides: 5 orders and $300 in three months, 95% of first replies within 24 hours, 4.8 stars (https://craftybase.com/blog/how-to-become-etsy-star-seller `[S]`). At about $33 that is ten orders. Only the 24-hour habit matters now.
- **Photo rule, early 2027.** Etsy will start enforcing at least one unedited photo of the real item. Sources mention exceptions for digital and made-to-order items without details (https://www.gelato.com/blog/etsy-ai-policy, https://getmakerloom.com/guides/etsy-ai-and-photo-rules `[S]`). Our last picture is the finished file itself, which is the best we have. Watch for a warning in the listing editor.

---

## 11. Pinterest

- Tailwind now recommends about 1 to 5 new pins a day, and 3 to 5 a week for new accounts; Pinterest gives no number (https://www.vivamomentum.com/how-often-should-you-pin-on-pinterest/, https://futuretweets.com/how-often-to-pin-on-pinterest-2026/ `[S]`). The January plan has 9 pins in four weeks. Raise to 3 a week, scheduled in one sitting. 11 pins are already written, and the assistant writes the rest.
- Videos first: the three listing videos. See section 6.
- Links from Share & Save only.
- Only pet and English pins. No Hebrew account.
- Expect nothing in January. I found no data on how long a new account takes. Custom cat portrait searches on Etsy are up 17%, dogs 7%, undated (https://community.etsy.com/forum/etsy-success-300/topic/etsy-insights-pet-shopping-trends-186666/ `[S]`), so make one cat board.

---

## 12. Who does what, in order

**On the phone, today or tomorrow (about 30 min):** Instagram WhatsApp button and second link; bio line; WhatsApp opening message, labels and hours; Facebook details and AI switch.
**On the PC, one evening (about 45 min):** instant reply in Meta Business Suite; Etsy Share & Save, sections, About, FAQ; Search Console.
**The assistant, without him:** site changes 2.1 to 2.9, new reels 2 to 9, highlight covers, About pictures and video, new pins, source links.
**Weekly (30 to 40 min):** one evening to schedule three videos and three pins. The rest of the days only answer people.

**Decisions only he can make**
1. A free verse and chorus before payment: yes or no.
2. Hide the clip package until there is a sample: yes or no.
3. First name, or a short voice note, on the site: yes or no.

**One number to watch until 31.1:** how many people wrote in WhatsApp, by source. Rule of this report, not a benchmark: visits without messages mean the page is the problem; no visits mean the videos are.

---

## 13. Where this differs from existing files
- `תוכנית תוכן ינואר.md`: posts 4 to 9 are AI stills; recommended as reels. Week 1 and 2 have one post each; recommended three a week.
- Same file, Pinterest part: link from the public page; should be the Share & Save link.
- `הגדרת וואטסאפ עסקי.md`: opening message, and payment before lyrics.
- Site: `content.ts` step 2 and 3 FAQ answers, `pricing.tsx` lead and clip card.

## 14. Not found
- Any 2026 data on accounts under 1,000 followers, or on Hebrew accounts.
- A measured effect of the AI label on reach in TikTok or Pinterest; only Meta's own statement for Instagram and Facebook.
- Data on hook wording (question or statement).
- A test showing that a preview before payment raises sales. It is common among competitors, not proven.
- Whether the AI switch exists in the Meta Business Suite and TikTok Studio schedulers.
- Whether Facebook page reviews are on or available for our page.
- Whether Share & Save is open to every country, Israel included.
- Official safe-area sizes for organic videos.
- Whether the live site matches the source copy, and whether it serves a sitemap.
