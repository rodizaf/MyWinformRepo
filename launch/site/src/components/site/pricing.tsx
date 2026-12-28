import { PRICES, SONG_READY, WHATSAPP_CLIP_URL, WHATSAPP_SONG_URL } from "../../content";
import { ClipSample } from "./clip-sample";
import { ArrowIcon, BoltIcon, CheckIcon } from "./icons";

const SONG_FEATURES = [
  "בית ופזמון בכתב לפני התשלום",
  "מילים מהסיפור שלכם",
  "2 גרסאות לבחירה",
  "שיר באורך של עד כ-3 דקות",
  "תיקון אחד במילים",
  "קובץ MP3 ודף מילים",
  `מוכן ${SONG_READY}`,
];

const CLIP_FEATURES = [
  "כל מה שיש בשיר האישי",
  "קליפ מ-6 עד 10 תמונות משפחתיות",
  "חלק מהתמונות מתעוררות לחיים",
  "מתאים להקרנה באירוע",
  "מוכן תוך 4 ימי עבודה מהתשלום ומקבלת כל הפרטים",
];

function FeatureList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`prc-list ${className}`}>
      {items.map((item) => (
        <li key={item}>
          <CheckIcon className="prc-check" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Main package CTA: a full-width bar; the arrow disc grows and nudges forward on hover. */
function OrderSongButton({ href }: { href: string }) {
  return (
    <a href={href} className="prc-order-main" target="_blank" rel="noopener noreferrer">
      <span>להזמנת שיר אישי</span>
      <span className="prc-order-disc" aria-hidden="true">
        <ArrowIcon />
      </span>
    </a>
  );
}

/** Secondary package CTA: an outline that floods with a warm tint from the start edge. */
function OrderClipButton({ href }: { href: string }) {
  return (
    <a href={href} className="prc-order-clip" target="_blank" rel="noopener noreferrer">
      <span>להזמנת שיר וקליפ</span>
      <ArrowIcon aria-hidden="true" />
    </a>
  );
}

type PricingProps = { songUrl?: string; clipUrl?: string };

export function Pricing({
  songUrl = WHATSAPP_SONG_URL,
  clipUrl = WHATSAPP_CLIP_URL,
}: PricingProps) {
  return (
    <section className="prc" id="prices" aria-labelledby="prices-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="prc-eyebrow">חבילות ומחירים</p>
          <h2 id="prices-title" className="h2">
            שיר אישי, ואם תרצו גם קליפ
          </h2>
          <p className="lead">
            לעשרת הלקוחות הראשונים, בשתי החבילות יחד, יש מחיר השקה, ובית ופזמון בכתב לפני התשלום.
            אהבתם? רק אז משלמים, בביט.
          </p>
        </div>

        <div className="prc-grid">
          <article className="prc-card prc-card--main" aria-labelledby="pkg-song">
            <span className="prc-badge">מחיר השקה</span>
            <h3 id="pkg-song" className="prc-name">
              שיר אישי
            </h3>
            <p className="prc-desc">
              שיר מקורי מהסיפור שלכם, עם השם, הזיכרונות והאנשים שחשובים לכם.
            </p>
            <div className="prc-price">
              <span className="prc-now prc-now--xl">
                <span className="prc-cur">₪</span>
                {PRICES.song.launch}
              </span>
              <span className="prc-was">אחר כך ₪{PRICES.song.regular}</span>
            </div>
            <p className="prc-launch">מחיר השקה לעשרת הלקוחות הראשונים</p>
            <FeatureList items={SONG_FEATURES} />
            <OrderSongButton href={songUrl} />
          </article>

          <article className="prc-card" aria-labelledby="pkg-clip">
            <h3 id="pkg-clip" className="prc-name">
              שיר וקליפ
            </h3>
            <p className="prc-desc">השיר האישי, וקליפ מתמונות משפחתיות שחלק מהן מתעוררות לחיים.</p>
            <div className="prc-price">
              <span className="prc-now">
                <span className="prc-cur">₪</span>
                {PRICES.clip.launch}
              </span>
              <span className="prc-was">אחר כך ₪{PRICES.clip.regular}</span>
            </div>
            <a href="#clip-sample" className="prc-watch">
              לצפות בדוגמה לקליפ
            </a>
            <FeatureList items={CLIP_FEATURES} />
            <OrderClipButton href={clipUrl} />
          </article>
        </div>

        <ClipSample />

        <div className="prc-express">
          <p className="prc-express-text">
            <BoltIcon className="prc-bolt" aria-hidden="true" />
            <span>
              <strong>צריכים את השיר מהר?</strong> אקספרס: השיר תוך 24 שעות מהתשלום ומקבלת כל
              הפרטים, לא כולל הזמן עד שאתם מאשרים את המילים, ולא כולל שבת וחג. בחבילה עם קליפ, הקליפ
              מגיע תוך 4 ימי עבודה.
            </span>
          </p>
          <span className="prc-express-tag">+₪{PRICES.express}</span>
        </div>
      </div>
    </section>
  );
}
