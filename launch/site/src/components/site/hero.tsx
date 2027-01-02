import { Fragment } from "react";
import {
  FIRST_TEN_NOTE,
  HERO_POINTS,
  HOME_HERO,
  WHATSAPP_LABEL,
  WHATSAPP_URL,
  type HeroContent,
} from "../../content";
import { ArrowIcon, CheckIcon, PlayIcon, WhatsAppGlyph } from "./icons";

/** Hero primary CTA: a filled terracotta pill; the glyph tilts on hover, the pill presses on tap. */
function HeroWhatsApp({ href }: { href: string }) {
  return (
    <a href={href} className="hero-wa" target="_blank" rel="noopener noreferrer">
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
function HeroSampleChip({ title }: { title: string }) {
  return (
    <a href="#samples" className="hero-chip">
      <span className="hero-chip-play" aria-hidden="true">
        <PlayIcon />
      </span>
      <span className="hero-chip-text">
        <span className="hero-chip-kicker">האזינו לשיר לדוגמה</span>
        <span className="hero-chip-title">{title}</span>
      </span>
      <span className="hero-chip-wave" aria-hidden="true">
        {[9, 16, 11, 20, 13, 18, 8, 15, 10].map((h, i) => (
          <i key={i} style={{ height: `${h}px` }} />
        ))}
      </span>
    </a>
  );
}

type HeroProps = {
  content?: HeroContent;
  whatsappUrl?: string;
  /** Inner pages have longer headlines, set a size smaller. */
  compact?: boolean;
};

export function Hero({
  content = HOME_HERO,
  whatsappUrl = WHATSAPP_URL,
  compact = false,
}: HeroProps) {
  const { eyebrow, title, sub, image, track } = content;

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-media">
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(min-width: 960px) 46vw, 100vw"
            width={image.width}
            height={image.height}
            alt={image.alt}
            fetchPriority="high"
            decoding="async"
            className="hero-img"
            style={image.position ? { objectPosition: image.position } : undefined}
          />
          <HeroSampleChip title={track.title} />
        </div>

        <div className="hero-copy">
          <p className="hero-eyebrow">{eyebrow}</p>
          <h1 id="hero-title" className={`hero-title${compact ? " hero-title--compact" : ""}`}>
            {title.map((line, i) => (
              <Fragment key={line}>
                {i > 0 ? (
                  <>
                    {" "}
                    <br />
                  </>
                ) : null}
                {line}
              </Fragment>
            ))}
          </h1>
          <p className="hero-sub">{sub}</p>
          <div className="hero-actions">
            <HeroWhatsApp href={whatsappUrl} />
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
          <p className="hero-note">{FIRST_TEN_NOTE}</p>
        </div>
      </div>
    </section>
  );
}
