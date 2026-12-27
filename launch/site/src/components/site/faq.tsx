import { FAQ } from "../../content";
import { MinusIcon, PlusIcon } from "./icons";

export function Faq() {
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
            <p className="faq-sub">כל מה שכדאי לדעת לפני שמזמינים.</p>
          </div>
        </div>
        <div className="faq-list">
          {FAQ.map((item, i) => (
            <details key={item.q} className="faq-item" open={i === 0}>
              <summary className="faq-q">
                <span>{item.q}</span>
                <PlusIcon className="faq-sign faq-plus" aria-hidden="true" />
                <MinusIcon className="faq-sign faq-minus" aria-hidden="true" />
              </summary>
              <p className="faq-a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
