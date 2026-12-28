import { WHATSAPP_URL } from "../../content";
import { NoteIcon, WhatsAppGlyph } from "./icons";

export type NavItem = { href: string; label: string };

const NAV: NavItem[] = [
  { href: "#samples", label: "שירים לדוגמה" },
  { href: "#how", label: "איך זה עובד" },
  { href: "#prices", label: "מחירים" },
  { href: "#faq", label: "שאלות נפוצות" },
];

/** Links on the inner pages: the same sections, and the way back home. */
export const PAGE_NAV: NavItem[] = [
  { href: "#samples", label: "שיר לדוגמה" },
  { href: "#how", label: "איך זה עובד" },
  { href: "#prices", label: "מחירים" },
  { href: "#faq", label: "שאלות נפוצות" },
  { href: "/", label: "לעמוד הבית" },
];

export function Brand({ className = "", href = "#top" }: { className?: string; href?: string }) {
  return (
    <a href={href} className={`brand ${className}`}>
      <img src="/assets/logo-mark.webp" alt="" width={44} height={44} className="brand-logo" />
      <span className="brand-text">
        <span className="brand-name">שיר לרגע</span>
        <span className="brand-tag">שירים אישיים מהסיפור שלכם</span>
      </span>
    </a>
  );
}

/** Mobile header CTA: an outlined pill that jumps to the samples; the note hops on hover. */
function ListenPill() {
  return (
    <a href="#samples" className="hdr-listen">
      <NoteIcon className="hdr-listen-note" aria-hidden="true" />
      <span>האזינו לשיר</span>
    </a>
  );
}

/** Desktop header CTA: a compact filled WhatsApp pill in the sticky bar. */
function HeaderWhatsApp({ href }: { href: string }) {
  return (
    <a href={href} className="hdr-wa" target="_blank" rel="noopener noreferrer">
      <WhatsAppGlyph aria-hidden="true" />
      <span>וואטסאפ</span>
    </a>
  );
}

type SiteHeaderProps = { nav?: NavItem[]; homeHref?: string; whatsappUrl?: string };

export function SiteHeader({
  nav = NAV,
  homeHref = "#top",
  whatsappUrl = WHATSAPP_URL,
}: SiteHeaderProps) {
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Brand href={homeHref} />
        <nav className="hdr-nav" aria-label="ניווט באתר">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hdr-link">
              {item.label}
            </a>
          ))}
        </nav>
        <ListenPill />
        <HeaderWhatsApp href={whatsappUrl} />
      </div>
    </header>
  );
}

export { NAV };
