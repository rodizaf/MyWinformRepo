import { OCCASIONS, type Occasion } from "../../content";
import { ArrowIcon } from "./icons";

function TileContent({ item }: { item: Occasion }) {
  return (
    <>
      <img
        src={item.image}
        alt={item.alt}
        width={520}
        height={650}
        loading="lazy"
        decoding="async"
        className="occ-img"
      />
      <div className="occ-cap">
        <h3 id={`occ-${item.id}`} className="occ-name">
          {item.name}
        </h3>
        <p className="occ-text">{item.text}</p>
      </div>
      {item.href ? (
        <span id={`occ-${item.id}-more`} className="occ-more">
          לעמוד המלא
          <ArrowIcon aria-hidden="true" />
        </span>
      ) : null}
    </>
  );
}

export function Occasions() {
  return (
    <section className="occ" id="occasions" aria-labelledby="occasions-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="occ-kicker">מתי מזמינים שיר?</p>
          <h2 id="occasions-title" className="h2">
            לרגעים שרוצים לזכור
          </h2>
          <p className="lead">שיר אישי מתאים כמעט לכל רגע משפחתי. הנה כמה מהם:</p>
        </div>
        <ul className="occ-grid">
          {OCCASIONS.map((item) => (
            <li key={item.id} className="occ-tile">
              {item.href ? (
                <a
                  href={item.href}
                  className="occ-link"
                  aria-labelledby={`occ-${item.id} occ-${item.id}-more`}
                >
                  <TileContent item={item} />
                </a>
              ) : (
                <TileContent item={item} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
