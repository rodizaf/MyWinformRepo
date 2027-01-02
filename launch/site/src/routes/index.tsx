import { createFileRoute } from "@tanstack/react-router";
import { canonicalHead } from "../page-head";
import { SiteHeader } from "../components/site/site-header";
import { Hero } from "../components/site/hero";
import { SamplePlayers } from "../components/site/sample-players";
import { HowItWorks } from "../components/site/how-it-works";
import { Pricing } from "../components/site/pricing";
import { Occasions } from "../components/site/occasions";
import { Faq, FaqJsonLd } from "../components/site/faq";
import { FinalCta } from "../components/site/final-cta";
import { SiteFooter } from "../components/site/site-footer";
import { StickyWhatsApp } from "../components/site/sticky-whatsapp";

export const Route = createFileRoute("/")({
  // Title, description and social tags come from the root route (app-meta.json).
  head: () => canonicalHead("/"),
  component: Index,
});

function Index() {
  return (
    <>
      <a href="#main" className="skip-link">
        דלגו לתוכן
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <SamplePlayers />
        <HowItWorks />
        <Pricing />
        <Occasions />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <StickyWhatsApp />
      <FaqJsonLd />
    </>
  );
}
