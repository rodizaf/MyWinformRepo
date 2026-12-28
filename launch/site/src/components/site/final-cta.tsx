import { WHATSAPP_LABEL, WHATSAPP_URL } from "../../content";
import { WhatsAppGlyph } from "./icons";

/** Closing CTA: the brand terracotta pill, larger than elsewhere; lifts on hover, presses on tap. */
function ClosingWhatsApp() {
  return (
    <a href={WHATSAPP_URL} className="cta-btn" target="_blank" rel="noopener noreferrer">
      <WhatsAppGlyph className="cta-btn-glyph" />
      <span>{WHATSAPP_LABEL}</span>
    </a>
  );
}

export function FinalCta() {
  return (
    <section className="cta" id="contact" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="cta-card">
          <div className="cta-media">
            <img
              src="/assets/photos/cta-saba.webp"
              alt="סבא עם אוזניות צוחק בהתרגשות, והבן והנכדים מתקרבים אליו"
              width={900}
              height={1125}
              loading="lazy"
              decoding="async"
              className="cta-img"
            />
          </div>
          <div className="cta-copy">
            <h2 id="cta-title" className="cta-title">
              יש לכם סיפור? בואו נהפוך אותו לשיר.
            </h2>
            <p className="cta-sub">
              ספרו לנו למי השיר ולאיזה אירוע. תקבלו בית ופזמון בכתב, ורק אם אהבתם תשלמו.
            </p>
            <ClosingWhatsApp />
          </div>
        </div>
      </div>
    </section>
  );
}
