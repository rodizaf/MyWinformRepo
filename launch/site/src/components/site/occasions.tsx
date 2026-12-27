import { OCCASIONS } from "../../content";
import { NoteIcon } from "./icons";

export function Occasions() {
  return (
    <section className="occ" id="occasions" aria-labelledby="occasions-title">
      <div className="wrap">
        <p className="occ-kicker">
          <NoteIcon aria-hidden="true" />
          מתי מזמינים שיר?
        </p>
        <h2 id="occasions-title" className="h2">
          לרגעים שרוצים לזכור
        </h2>
        <p className="lead occ-lead">שיר אישי מתאים כמעט לכל רגע משפחתי. הנה כמה מהם:</p>
        <ul className="occ-grid">
          {OCCASIONS.map((item) => (
            <li key={item.icon} className="occ-item">
              <div className="occ-icon-row">
                <img
                  src={`/assets/icons/${item.icon}.webp`}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  className="occ-icon"
                />
                <span className="occ-staff" aria-hidden="true" />
              </div>
              <h3 className="occ-name">{item.name}</h3>
              <p className="occ-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
