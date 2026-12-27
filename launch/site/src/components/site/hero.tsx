import { HERO_POINTS, SAMPLE_TRACKS, WHATSAPP_LABEL, WHATSAPP_URL } from "../../content";
import { ArrowIcon, CheckIcon, PlayIcon, WhatsAppGlyph } from "./icons";

const FEATURED = SAMPLE_TRACKS[1];

/** Hero primary CTA: a filled terracotta pill; the glyph tilts on hover, the pill presses on tap. */
function HeroWhatsApp() {
  return (
    <a href={WHATSAPP_URL} className="hero-wa" target="_blank" rel="noopener noreferrer">
      <WhatsAppGlyph className="hero-wa-glyph" />
      <span>{WHATSAPP_LABEL}</span>
    </a>
  );
}

/** Hero secondary: a plain text link whose arrow walks forward on hover. */
function HeroHowLink() {
  return (
    <a href="#how" className="hero-how">
      <span>איך זה עובד?</span>
      <ArrowIcon className="hero-how-arrow" aria-hidden="true" />
    </a>
  );
}

/** A "now playing" card on the photo that jumps to the sample players. */
function HeroSampleChip() {
  return (
    <a href="#samples" className="hero-chip">
      <span className="hero-chip-play" aria-hidden="true">
        <PlayIcon />
      </span>
      <span className="hero-chip-text">
        <span className="hero-chip-kicker">השמיעו שיר לדוגמה</span>
        <span className="hero-chip-title">{FEATURED.title}</span>
      </span>
      <span className="hero-chip-wave" aria-hidden="true">
        {[9, 16, 11, 20, 13, 18, 8, 15, 10].map((h, i) => (
          <i key={i} style={{ height: `${h}px` }} />
        ))}
      </span>
    </a>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-media">
          <img
            src="/assets/photos/hero-savta-1200.webp"
            srcSet="/assets/photos/hero-savta-720.webp 720w, /assets/photos/hero-savta-1200.webp 1200w"
            sizes="(min-width: 960px) 46vw, 100vw"
            width={1200}
            height={1500}
            alt="סבתא שומעת שיר שנכתב בשבילה, יד על הלב, ולצידה הבת והנכד מחייכים"
            fetchPriority="high"
            decoding="async"
            className="hero-img"
          />
          <HeroSampleChip />
        </div>

        <div className="hero-copy">
          <p className="hero-eyebrow">שיר מקורי שנכתב רק בשבילכם</p>
          <h1 id="hero-title" className="hero-title">
            לסיפור שלכם <br />
            מגיע שיר משלו
          </h1>
          <p className="hero-sub">
            ספרו לנו על מי שאתם אוהבים, ואנחנו נכתוב ונפיק שיר אישי עם השם, הזיכרונות והמשפטים שרק
            אצלכם אומרים.
          </p>
          <div className="hero-actions">
            <HeroWhatsApp />
            <HeroHowLink />
          </div>
          <ul className="hero-points">
            {HERO_POINTS.map((point) => (
              <li key={point}>
                <CheckIcon aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
