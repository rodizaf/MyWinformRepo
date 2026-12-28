import { useEffect, useState } from "react";
import { WHATSAPP_LABEL, WHATSAPP_URL } from "../../content";
import { WhatsAppGlyph } from "./icons";

/**
 * Mobile-only WhatsApp bar pinned to the bottom of the screen. It shows once
 * the hero has scrolled away and hides again over the closing card, so it
 * never doubles a WhatsApp button already on screen. No slide animation: the
 * page is static by design.
 */
export function StickyWhatsApp({ href = WHATSAPP_URL }: { href?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const closing = document.getElementById("contact");
    if (!hero || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    // Hidden while the hero or the closing card (each with its own button) is on screen.
    const onScreen = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) onScreen.set(entry.target, entry.isIntersecting);
        setVisible(![...onScreen.values()].some(Boolean));
      },
      { rootMargin: "-80px 0px 0px 0px" },
    );
    observer.observe(hero);
    if (closing) observer.observe(closing);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`sticky-wa${visible ? " is-visible" : ""}`}
      aria-hidden={visible ? undefined : true}
    >
      <a
        href={href}
        className="sticky-wa-btn"
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
      >
        <WhatsAppGlyph aria-hidden="true" />
        <span>{WHATSAPP_LABEL}</span>
      </a>
    </div>
  );
}
