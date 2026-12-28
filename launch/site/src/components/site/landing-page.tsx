import type { LandingContent } from "../../content-pages";
import { Faq, FaqJsonLd } from "./faq";
import { FinalCta } from "./final-cta";
import { Hero } from "./hero";
import { HowItWorks } from "./how-it-works";
import { SongGivers, SongUses, StoryList } from "./page-sections";
import { Pricing } from "./pricing";
import { SamplePlayers } from "./sample-players";
import { SiteFooter } from "./site-footer";
import { PAGE_NAV, SiteHeader } from "./site-header";
import { StickyWhatsApp } from "./sticky-whatsapp";

/** One inner page for one kind of visitor. The steps and the prices are the home page's own. */
export function LandingPage({ page }: { page: LandingContent }) {
  const { whatsapp, hero, sample, who, uses, story, faq, closing } = page;

  return (
    <>
      <a href="#main" className="skip-link">
        דלגו לתוכן
      </a>
      <SiteHeader nav={PAGE_NAV} homeHref="/" whatsappUrl={whatsapp.general} />
      <main id="main">
        <Hero content={hero} whatsappUrl={whatsapp.general} compact />
        <SamplePlayers tracks={[sample.track]} title="ככה זה נשמע" lead={sample.lead} />
        {who ? <SongGivers {...who} /> : null}
        <SongUses {...uses} />
        <StoryList {...story} />
        <HowItWorks />
        <Pricing songUrl={whatsapp.song} clipUrl={whatsapp.clip} />
        <Faq items={faq} more={{ href: "/#faq", label: "לכל השאלות בעמוד הבית" }} />
        <FinalCta {...closing} whatsappUrl={whatsapp.general} />
        <p className="page-home">
          מחפשים שיר לאירוע אחר? <a href="/#occasions">לעמוד הבית</a>
        </p>
      </main>
      <SiteFooter nav={PAGE_NAV} homeHref="/" />
      <StickyWhatsApp href={whatsapp.general} />
      <FaqJsonLd items={faq} />
    </>
  );
}
