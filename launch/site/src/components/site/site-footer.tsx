import { AI_DISCLOSURE } from "../../content";
import { Brand, NAV, type NavItem } from "./site-header";

type SiteFooterProps = { nav?: NavItem[]; homeHref?: string };

export function SiteFooter({ nav = NAV, homeHref = "#top" }: SiteFooterProps) {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <Brand href={homeHref} />
          <nav className="ftr-nav" aria-label="קישורים בתחתית העמוד">
            {nav.map((item) => (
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
