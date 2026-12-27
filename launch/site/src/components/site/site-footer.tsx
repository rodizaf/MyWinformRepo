import { AI_DISCLOSURE } from "../../content";
import { Brand, NAV } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <Brand />
          <nav className="ftr-nav" aria-label="קישורים בתחתית העמוד">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="ftr-link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="ftr-disclosure">{AI_DISCLOSURE}</p>
        <p className="ftr-copy">© 2026 שיר לרגע. שירים אישיים בהזמנה.</p>
      </div>
    </footer>
  );
}
