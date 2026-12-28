import { CLOSING_OFFER, WHATSAPP_LABEL, WHATSAPP_URL } from "../../content";
import { WhatsAppGlyph } from "./icons";

/** Closing CTA: the brand terracotta pill, larger than elsewhere; lifts on hover, presses on tap. */
function ClosingWhatsApp({ href }: { href: string }) {
  return (
    <a href={href} className="cta-btn" target="_blank" rel="noopener noreferrer">
      <WhatsAppGlyph className="cta-btn-glyph" />
      <span>{WHATSAPP_LABEL}</span>
    </a>
  );
}

type FinalCtaProps = { title?: string; text?: string; whatsappUrl?: string };

export function FinalCta({
  title = "יש לכם סיפור? בואו נהפוך אותו לשיר.",
  text = `ספרו לנו למי השיר ולאיזה אירוע. ${CLOSING_OFFER}`,
  whatsappUrl = WHATSAPP_URL,
}: FinalCtaProps) {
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
              {title}
            </h2>
            <p className="cta-sub">{text}</p>
            <ClosingWhatsApp href={whatsappUrl} />
          </div>
        </div>
      </div>
    </section>
  );
}
