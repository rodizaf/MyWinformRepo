import { createFileRoute } from "@tanstack/react-router";
import { BAR_MITZVA } from "../content-pages";
import { pageHead } from "../page-head";
import { LandingPage } from "../components/site/landing-page";

export const Route = createFileRoute("/bar-mitzva")({
  head: () =>
    pageHead({
      path: "/bar-mitzva",
      title: "שיר לבר מצווה ולבת מצווה, מהסיפור שלהם",
      description:
        "שיר אישי בעברית לבר או לבת מצווה: לכניסה, להקרנה או כמתנה מההורים. מקשיבים לשיר לדוגמה, מספרים לנו בוואטסאפ ומקבלים שתי גרסאות לבחירה. נוצר בעזרת AI.",
      image: "/assets/social/og-bar-mitzva.jpg",
      imageAlt: "שיר לרגע: שיר לבר ולבת מצווה, מהסיפור שלהם",
    }),
  component: BarMitzva,
});

function BarMitzva() {
  return <LandingPage page={BAR_MITZVA} />;
}
