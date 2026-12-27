import { WHATSAPP_LABEL, WHATSAPP_URL } from "../../content";
import { ArrowIcon, NoteIcon, WhatsAppGlyph } from "./icons";

/** Hero primary CTA: a filled terracotta pill, the glyph tilts on hover, presses on tap. */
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

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <NoteIcon aria-hidden="true" />
            שיר מקורי שנכתב רק בשבילכם
          </p>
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
        </div>

        <div className="hero-art">
          <div className="hero-staff" aria-hidden="true">
            <NoteIcon className="hero-staff-note n1" />
            <NoteIcon className="hero-staff-note n2" />
            <NoteIcon className="hero-staff-note n3" />
            <NoteIcon className="hero-staff-note n4" />
          </div>
          <figure className="hero-plate">
            <img
              src="/assets/hero-family-1600.webp"
              srcSet="/assets/hero-family-900.webp 900w, /assets/hero-family-1600.webp 1600w"
              sizes="(min-width: 960px) 520px, 100vw"
              width={1600}
              height={1067}
              alt="איור: סבתא, ילד ואמא יושבים על ספה ומקשיבים לשיר מרדיו ישן"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
