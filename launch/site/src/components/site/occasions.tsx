import { OCCASIONS } from "../../content";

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
                <h3 className="occ-name">{item.name}</h3>
                <p className="occ-text">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
