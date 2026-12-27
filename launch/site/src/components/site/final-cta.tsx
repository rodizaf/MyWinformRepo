import { WHATSAPP_LABEL, WHATSAPP_URL } from "../../content";
import { NoteIcon, WhatsAppGlyph } from "./icons";

/** Closing CTA: a cream pill on the terracotta band that lifts on hover and stamps down on press. */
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
        <div className="cta-band">
          <NoteIcon className="cta-note" aria-hidden="true" />
          <h2 id="cta-title" className="cta-title">
            יש לכם סיפור? בואו נכתוב אותו.
          </h2>
          <p className="cta-sub">
            ספרו לנו בקצרה למי השיר ולאיזה אירוע, ונחזור אליכם עם כל הפרטים.
          </p>
          <ClosingWhatsApp />
        </div>
      </div>
    </section>
  );
}
