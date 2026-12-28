import { createFileRoute } from "@tanstack/react-router";
import { HATUNA } from "../content-pages";
import { pageHead } from "../page-head";
import { LandingPage } from "../components/site/landing-page";

export const Route = createFileRoute("/hatuna")({
  head: () =>
    pageHead({
      path: "/hatuna",
      title: "שיר אישי לחתונה וליום נישואים, מהסיפור שלכם",
      description:
        "שיר אישי בעברית לחתונה או ליום נישואים, עם השמות שלכם: לכניסה לחופה, לריקוד הראשון או כמתנה לזוג. מקשיבים לדוגמה ומקבלים שתי גרסאות לבחירה. נוצר בעזרת AI.",
      image: "/assets/social/og-hatuna.jpg",
      imageAlt: "שיר לרגע: שיר לחתונה וליום נישואים, מהסיפור שלכם",
    }),
  component: Hatuna,
});

function Hatuna() {
  return <LandingPage page={HATUNA} />;
}
