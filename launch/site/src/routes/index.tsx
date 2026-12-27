import { createFileRoute } from "@tanstack/react-router";
import { FAQ } from "../content";
import { SiteHeader } from "../components/site/site-header";
import { Hero } from "../components/site/hero";
import { SamplePlayers } from "../components/site/sample-players";
import { HowItWorks } from "../components/site/how-it-works";
import { Pricing } from "../components/site/pricing";
import { Occasions } from "../components/site/occasions";
import { Faq } from "../components/site/faq";
import { FinalCta } from "../components/site/final-cta";
import { SiteFooter } from "../components/site/site-footer";
import { FloatingWhatsApp } from "../components/site/floating-whatsapp";

export const Route = createFileRoute("/")({
  // Title, description and social tags come from the root route (app-meta.json).
  component: Index,
});

const faqJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "he",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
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
      <FloatingWhatsApp />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
    </>
  );
}
