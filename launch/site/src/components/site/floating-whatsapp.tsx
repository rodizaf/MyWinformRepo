import { useEffect, useState } from "react";
import { WHATSAPP_LABEL, WHATSAPP_URL } from "../../content";
import { WhatsAppGlyph } from "./icons";

/**
 * Mobile-only round WhatsApp button. It slides in once the hero (with its own
 * WhatsApp button) has scrolled away, so the two never compete.
 */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      rootMargin: "-120px 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={WHATSAPP_URL}
      className={`fab${visible ? " is-visible" : ""}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={WHATSAPP_LABEL}
      tabIndex={visible ? 0 : -1}
      aria-hidden={visible ? undefined : true}
    >
      <WhatsAppGlyph />
    </a>
  );
}
