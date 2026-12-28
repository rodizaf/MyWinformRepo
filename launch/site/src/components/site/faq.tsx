import { FAQ, type FaqItem } from "../../content";
import { MinusIcon, PlusIcon } from "./icons";

type FaqProps = {
  items?: FaqItem[];
  sub?: string;
  /** Link to the full list, shown under a shorter one. */
  more?: { href: string; label: string };
};

export function Faq({ items = FAQ, sub = "כל מה שכדאי לדעת לפני שמזמינים.", more }: FaqProps) {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-aside">
          <span className="faq-mark" aria-hidden="true">
            ?
          </span>
          <div>
            <h2 id="faq-title" className="h2">
              שאלות נפוצות
            </h2>
            <p className="faq-sub">{sub}</p>
          </div>
        </div>
        <div className="faq-list">
          {items.map((item, i) => (
            <details key={item.id} className="faq-item" open={i === 0}>
              <summary className="faq-q">
                <span>{item.q}</span>
                <PlusIcon className="faq-sign faq-plus" aria-hidden="true" />
                <MinusIcon className="faq-sign faq-minus" aria-hidden="true" />
              </summary>
              <p className="faq-a">{item.a}</p>
            </details>
          ))}
          {more ? (
            <a href={more.href} className="faq-more">
              {more.label}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** The same questions as structured data for search engines. */
export function FaqJsonLd({ items = FAQ }: { items?: FaqItem[] }) {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "he",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
