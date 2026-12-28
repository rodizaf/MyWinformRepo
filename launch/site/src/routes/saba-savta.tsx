import { createFileRoute } from "@tanstack/react-router";
import { SABA_SAVTA } from "../content-pages";
import { pageHead } from "../page-head";
import { LandingPage } from "../components/site/landing-page";

export const Route = createFileRoute("/saba-savta")({
  head: () =>
    pageHead({
      path: "/saba-savta",
      title: "שיר לסבא או לסבתא, מתנה מכל המשפחה",
      description:
        "שיר אישי בעברית ליום הולדת של סבא או סבתא, או כמתנה מכל המשפחה. כל אחד מספר זיכרון קטן, ואתם מקבלים שתי גרסאות לבחירה. נוצר בעזרת AI.",
      image: "/assets/social/og-saba-savta.jpg",
      imageAlt: "שיר לרגע: שיר לסבא או לסבתא, מכל המשפחה",
    }),
  component: SabaSavta,
});

function SabaSavta() {
  return <LandingPage page={SABA_SAVTA} />;
}
