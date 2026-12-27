import { NoteIcon } from "./icons";

const NAV = [
  { href: "#samples", label: "שירים לדוגמה" },
  { href: "#how", label: "איך זה עובד" },
  { href: "#prices", label: "מחירים" },
  { href: "#faq", label: "שאלות נפוצות" },
];

export function Brand({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`brand ${className}`}>
      <img src="/assets/logo-mark.webp" alt="" width={44} height={44} className="brand-logo" />
      <span className="brand-text">
        <span className="brand-name">שיר לרגע</span>
        <span className="brand-tag">שירים אישיים מהסיפור שלכם</span>
      </span>
    </a>
  );
}

/** Header CTA: an outlined pill whose note hops on hover. */
function ListenPill() {
  return (
    <a href="#samples" className="hdr-listen">
      <NoteIcon className="hdr-listen-note" aria-hidden="true" />
      <span>השמיעו שיר</span>
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Brand />
        <nav className="hdr-nav" aria-label="ניווט באתר">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="hdr-link">
              {item.label}
            </a>
          ))}
        </nav>
        <ListenPill />
      </div>
    </header>
  );
}

export { NAV };
