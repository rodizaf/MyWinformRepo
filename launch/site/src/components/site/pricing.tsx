import { WHATSAPP_CLIP_URL, WHATSAPP_SONG_URL } from "../../content";
import { ArrowIcon, BoltIcon, CheckIcon } from "./icons";

const SONG_FEATURES = [
  "בית ופזמון בכתב לפני התשלום",
  "מילים מהסיפור שלכם",
  "2 גרסאות לבחירה",
  "שיר באורך של עד כ-3 דקות",
  "תיקון אחד במילים",
  "קובץ MP3 ודף מילים",
  "מוכן תוך 3 ימי עבודה מהתשלום ומקבלת כל הפרטים",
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
function OrderSongButton() {
  return (
    <a href={WHATSAPP_SONG_URL} className="prc-order-main" target="_blank" rel="noopener noreferrer">
      <span>להזמנת שיר אישי</span>
      <span className="prc-order-disc" aria-hidden="true">
        <ArrowIcon />
      </span>
    </a>
  );
}

/** Secondary package CTA: an outline that floods with a warm tint from the start edge. */
function OrderClipButton() {
  return (
    <a href={WHATSAPP_CLIP_URL} className="prc-order-clip" target="_blank" rel="noopener noreferrer">
      <span>להזמנת שיר וקליפ</span>
      <ArrowIcon aria-hidden="true" />
    </a>
  );
}

export function Pricing() {
  return (
    <section className="prc" id="prices" aria-labelledby="prices-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="prc-eyebrow">חבילות ומחירים</p>
          <h2 id="prices-title" className="h2">
            שיר אישי, ואם תרצו גם קליפ
          </h2>
          <p className="lead">
            לעשרת הלקוחות הראשונים, בשתי החבילות יחד, יש מחיר השקה, ובית ופזמון בכתב לפני התשלום. אהבתם? רק אז משלמים, בביט.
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
                <span className="prc-cur">₪</span>199
              </span>
              <span className="prc-was">אחר כך ₪249</span>
            </div>
            <p className="prc-launch">מחיר השקה לעשרת הלקוחות הראשונים</p>
            <FeatureList items={SONG_FEATURES} />
            <OrderSongButton />
          </article>

          <article className="prc-card" aria-labelledby="pkg-clip">
            <h3 id="pkg-clip" className="prc-name">
              שיר וקליפ
            </h3>
            <p className="prc-desc">השיר האישי, וקליפ מתמונות משפחתיות שחלק מהן מתעוררות לחיים.</p>
            <div className="prc-price">
              <span className="prc-now">
                <span className="prc-cur">₪</span>379
              </span>
              <span className="prc-was">אחר כך ₪449</span>
            </div>
            <span className="prc-soon">בקרוב: דוגמה לקליפ</span>
            <FeatureList items={CLIP_FEATURES} />
            <OrderClipButton />
          </article>
        </div>

        <div className="prc-express">
          <p className="prc-express-text">
            <BoltIcon className="prc-bolt" aria-hidden="true" />
            <span>
              <strong>צריכים את השיר מהר?</strong> אקספרס: השיר תוך 24 שעות מהתשלום ומקבלת כל
              הפרטים, לא כולל הזמן עד שאתם מאשרים את המילים, ולא כולל שבת וחג. בחבילה עם קליפ, הקליפ
              מגיע תוך 4 ימי עבודה.
            </span>
          </p>
          <span className="prc-express-tag">+₪100</span>
        </div>
      </div>
    </section>
  );
}
