// All visible copy and links for the "שיר לרגע" landing page live here, so the
// owner can change a price or a sentence in one place.

const WA_PHONE = "972552812632";
const WA_MESSAGE = "היי, הגעתי מהאתר ואשמח לשמוע על שיר אישי";

export const waUrl = (message: string) =>
  `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL = waUrl(WA_MESSAGE);

/** Each package opens WhatsApp with its own first message, so the owner sees what was asked for. */
export const WHATSAPP_SONG_URL = waUrl(
  "היי, הגעתי מהאתר. אשמח לקבל בית ופזמון לשיר אישי. השיר בשביל: ",
);
export const WHATSAPP_CLIP_URL = waUrl("היי, הגעתי מהאתר ומעניין אותי שיר וקליפ. השיר בשביל: ");

/** One label for the "talk to us on WhatsApp" intent, reused everywhere. */
export const WHATSAPP_LABEL = "דברו איתנו בוואטסאפ";

export const SITE_URL = "https://shirlarega.higgsfield.app";

/** All prices in shekels. Every price on the site reads from here. */
export const PRICES = {
  song: { launch: 199, regular: 249 },
  clip: { launch: 379, regular: 449 },
  express: 100,
};

/** When the song is ready, in the same words everywhere. */
export const SONG_READY = "תוך 3 ימי עבודה מהתשלום ומקבלת כל הפרטים";

export type SampleTrack = {
  id: string;
  title: string;
  meta: string;
  src: string;
  /** Length in seconds, shown before the file is loaded. */
  duration: number;
  image: string;
  alt: string;
};

export const SAMPLE_TRACKS: SampleTrack[] = [
  {
    id: "barmitzvah",
    title: "היום אתה בר מצווה",
    meta: "שיר לבר המצווה של איתי · שירה: זמר",
    src: "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lz2YuGPFqyF5oXg61lPmHQx6jA/aefb7d5e-1416-4de8-948b-c26de205ef3e.mp3",
    duration: 143,
    image: "/assets/photos/sample-barmitzvah.webp",
    alt: "נער בבר מצווה עם כיפה וטלית, צוחק בזמן שההורים ואחותו מחבקים אותו",
  },
  {
    id: "savta80",
    title: "שמונים, סבתא רחל",
    meta: "יום הולדת 80 לסבתא · שירה: זמרת",
    src: "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lz2YuGPFqyF5oXg61lPmHQx6jA/f621e063-2d0f-46a2-965d-d37fb7c4f94c.mp3",
    duration: 171,
    image: "/assets/photos/sample-savta.webp",
    alt: "סבתא צוחקת ליד עוגת יום הולדת עם נרות, והנכדים מחבקים ומנשקים אותה",
  },
  {
    id: "wedding",
    title: "את הבית שלי",
    meta: "חתן שר לנועה בחתונה · שירה: זמר",
    src: "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lz2YuGPFqyF5oXg61lPmHQx6jA/69011701-888e-4c6e-a115-d2d3eee9abb2.mp3",
    duration: 179,
    image: "/assets/photos/sample-wedding.webp",
    alt: "חתן שר לכלה ומחזיק את ידיה בחתונה בשעת שקיעה",
  },
];

/** 45 seconds of the sample clip, shown under the packages. */
export const CLIP_SAMPLE = {
  src: "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lz2YuGPFqyF5oXg61lPmHQx6jA/867c5f6d-9683-485d-bc1f-a4345d87e0f8.mp4",
  poster: "/assets/photos/clip-sample-poster.webp",
  width: 720,
  height: 820,
  label: "דוגמה לקליפ: שיר ליום הולדת 80 של סבתא רחל",
  title: "ככה נראה קליפ",
  text: "45 שניות מהקליפ של סבתא רחל. אצלכם אלה יהיו התמונות שלכם, והשיר שלכם. הקליפ המלא באורך השיר, והמילים מופיעות על המסך.",
  note: "המשפחה בדוגמה בדויה. השיר, התמונות והקליפ נוצרו בעזרת AI.",
};

export type HeroContent = {
  eyebrow: string;
  /** One entry per line of the headline. */
  title: string[];
  sub: string;
  image: {
    src: string;
    srcSet: string;
    width: number;
    height: number;
    alt: string;
    /** Which part of the photo stays visible when a phone crops it. Default: 50% 30%. */
    position?: string;
  };
  /** The sample named on the photo; the link jumps to the players. */
  track: SampleTrack;
};

export const HOME_HERO: HeroContent = {
  eyebrow: "שיר מקורי, רק בשבילכם",
  title: ["לסיפור שלכם", "מגיע שיר משלו"],
  sub: "ספרו לנו על מי שאתם אוהבים, ואנחנו נהפוך את זה לשיר אישי עם השם, הזיכרונות והמשפטים שרק אצלכם אומרים.",
  image: {
    src: "/assets/photos/hero-savta-1200.webp",
    srcSet: "/assets/photos/hero-savta-720.webp 720w, /assets/photos/hero-savta-1200.webp 1200w",
    width: 1200,
    height: 1500,
    alt: "סבתא שומעת שיר שנוצר בשבילה, יד על הלב, ולצידה הבת והנכד מחייכים",
  },
  track: SAMPLE_TRACKS[1],
};

export const STEPS = [
  {
    title: "מספרים לנו את הסיפור",
    text: "עונים על כמה שאלות קצרות: למי השיר, לאיזה אירוע, ואילו זיכרונות ושמות חייבים להיכנס. אפשר גם בהודעות קוליות.",
  },
  {
    title: "רואים מילים לפני שמשלמים",
    text: "לעשרת הלקוחות הראשונים אנחנו מכינים מהסיפור בית ופזמון בכתב, בעזרת AI ובעריכה שלנו, בלי תשלום ובלי התחייבות. אהבתם? משלמים, ואנחנו משלימים את המילים ושולחים אותן לאישור. יש תיקון אחד בלי תוספת תשלום.",
  },
  {
    title: "מקבלים 2 גרסאות לבחירה",
    text: "תוך 3 ימי עבודה מהתשלום ומקבלת כל הפרטים מגיעות אליכם שתי גרסאות של השיר, ובוחרים את זו שהכי מרגשת אתכם. הזמן עד שאתם מאשרים את המילים לא נספר.",
  },
];

/** Short facts shown under the hero button. */
export const HERO_POINTS = [
  "קודם רואים מילים, אחר כך משלמים",
  "2 גרסאות לבחירה",
  "מוכן תוך 3 ימי עבודה",
];

/** The free verse and chorus are limited. Shown under the hero points on every page. */
export const FIRST_TEN_NOTE = "מילים לפני התשלום: לעשרת הלקוחות הראשונים.";

/** The same limit in the closing card. */
export const CLOSING_OFFER = "עשרת הלקוחות הראשונים מקבלים בית ופזמון בכתב, ומשלמים רק אם אהבו.";

export type Occasion = {
  id: string;
  name: string;
  text: string;
  image: string;
  alt: string;
  /** Set when the occasion has its own page. The whole tile then links to it. */
  href?: string;
};

export const OCCASIONS: Occasion[] = [
  {
    id: "mitzvah",
    name: "בר ובת מצווה",
    text: "לכניסה, להקרנה או כמתנה מההורים",
    image: "/assets/photos/occ-mitzvah.webp",
    alt: "נערה בבת מצווה רוקדת וצוחקת עם אמא שלה",
    href: "/bar-mitzva",
  },
  {
    id: "birthday",
    name: "ימי הולדת",
    text: "יום הולדת עגול, או סתם כי בא לכם לרגש",
    image: "/assets/photos/occ-birthday.webp",
    alt: "אישה מכבה נרות על עוגת יום הולדת, מוקפת משפחה וחברים שמוחאים כפיים",
  },
  {
    id: "wedding",
    name: "חתונות",
    text: "לכניסה לחופה, או כהפתעה לבן או לבת הזוג",
    image: "/assets/photos/occ-wedding.webp",
    alt: "כלה הולכת לחופה שלובת זרוע עם אבא שלה, בין עצי זית",
    href: "/hatuna",
  },
  {
    id: "anniversary",
    name: "ימי נישואים",
    text: "כל השנים ביחד, בשיר אחד",
    image: "/assets/photos/occ-anniversary.webp",
    alt: "זוג מבוגר רוקד לאט בסלון, מצח אל מצח",
    href: "/hatuna",
  },
  {
    id: "grandparents",
    name: "מתנה לסבא ולסבתא",
    text: "הסיפור של המשפחה, מכל הנכדים",
    image: "/assets/photos/occ-grandparents.webp",
    alt: "סבא וסבתא מקשיבים לשיר מטאבלט שהנכדים מחזיקים, סבא מוחה דמעה",
    href: "/saba-savta",
  },
  {
    id: "thanks",
    name: "פרידה או תודה",
    text: "למורה, לצוות, או למי שהיה שם בשבילכם",
    image: "/assets/photos/occ-thanks.webp",
    alt: "גננת מתרגשת ומקבלת זר פרחים מהילדים במסיבת סוף שנה",
  },
];

export type FaqItem = { id: string; q: string; a: string };

export const FAQ: FaqItem[] = [
  {
    id: "time",
    q: "כמה זמן זה לוקח?",
    a: `שיר אישי מוכן ${SONG_READY}, ושיר וקליפ תוך 4 ימי עבודה. הזמן עד שאתם מאשרים את המילים לא נספר. צריכים מהר יותר? באקספרס, בתוספת של ₪${PRICES.express}, השיר אצלכם תוך 24 שעות מהתשלום ומקבלת כל הפרטים. גם כאן לא נספר הזמן עד שאתם מאשרים את המילים, וגם שבת וחג לא נספרים. האקספרס הוא לשיר בלבד. קליפ מגיע תוך 4 ימי עבודה.`,
  },
  {
    id: "edit",
    q: "אפשר לשנות מילים?",
    a: "כן. לפני שמפיקים את השיר אתם מקבלים את המילים לאישור, ויש תיקון אחד במילים בלי תוספת תשלום.",
  },
  {
    id: "send",
    q: "מה צריך לשלוח לכם?",
    a: "תשובות קצרות לכמה שאלות: למי השיר ולאיזה אירוע, איך מבטאים את השם, כמה זיכרונות וסיפורים קטנים, שמות שחייבים להופיע, ומי תרצו שישיר, זמר או זמרת. אפשר לענות בהודעות קוליות. לשיר עם קליפ שולחים גם 6 עד 10 תמונות. אנחנו לא מפרסמים שום שיר או תמונה בלי אישור שלכם בכתב.",
  },
  {
    id: "pay",
    q: "איך משלמים?",
    a: "בביט (Bit), ורק אחרי שראיתם בית ופזמון. שולחים לנו את הסיפור, ואנחנו מכינים ממנו בית ופזמון בכתב, בלי תשלום. אהבתם? משלמים, ואנחנו משלימים את המילים ושולחים אותן לאישור תוך יום עבודה (באקספרס תוך כמה שעות). לא אהבתם? לא משלמים. ההצעה הזאת היא לעשרת הלקוחות הראשונים.",
  },
  {
    id: "ai",
    q: "איך השירים נוצרים?",
    a: "גם המילים וגם המוזיקה והשירה נוצרות בעזרת כלי בינה מלאכותית (AI), מתוך הסיפור שלכם. אנחנו עורכים את המילים, שולחים אותן לאישור שלכם ומקשיבים לכל שיר לפני שהוא נשלח. גם התמונות באתר, והאנשים שבהן, נוצרו בעזרת AI.",
  },
  {
    id: "diy",
    q: "למה לא לעשות שיר לבד באתר של AI?",
    a: "אפשר, ויש אתרים שמכינים שיר תוך דקות ובפחות כסף. אצלנו יש אדם באמצע: שואלים אתכם על הסיפור, עורכים את המילים, בודקים שהשמות נשמעים נכון ומקשיבים לכל שיר לפני שהוא נשלח.",
  },
  {
    id: "cancel",
    q: "אפשר לבטל הזמנה?",
    a: "עד התשלום אין שום התחייבות, גם אם כבר קיבלתם בית ופזמון. אחרי התשלום אנחנו מתחילים להכין שיר בהזמנה אישית, ומהרגע הזה אי אפשר לבטל. אם משהו במילים לא מרגיש לכם נכון, בשביל זה יש תיקון.",
  },
];

export const AI_DISCLOSURE =
  "המילים, המוזיקה והשירה נוצרות בעזרת כלי בינה מלאכותית (AI), מהסיפור שלכם. אנחנו עורכים את המילים, שולחים אותן לאישור שלכם ומקשיבים לכל שיר לפני שהוא נשלח. השמות והסיפורים בשירים לדוגמה בדויים, והתמונות באתר, כולל האנשים שבהן, נוצרו בעזרת AI.";
