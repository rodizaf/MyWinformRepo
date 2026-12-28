// All visible copy for the two inner pages: /bar-mitzva and /saba-savta.
// Prices, the steps and the shared questions come from content.ts.

import {
  CLOSING_OFFER,
  FAQ,
  SAMPLE_TRACKS,
  SONG_READY,
  waUrl,
  type FaqItem,
  type HeroContent,
  type SampleTrack,
} from "./content";

export type UseIcon = "entrance" | "screening" | "gift" | "birthday" | "family" | "anytime";

export type LandingContent = {
  /** WhatsApp links of this page, each with its own first message. */
  whatsapp: { general: string; song: string; clip: string };
  hero: HeroContent;
  sample: { track: SampleTrack; lead: string };
  uses: { title: string; lead: string; items: { icon: UseIcon; title: string; text: string }[] };
  story: { title: string; lead: string; items: string[]; tip: string };
  faq: FaqItem[];
  closing: { title: string; text: string };
};

function track(id: string): SampleTrack {
  const found = SAMPLE_TRACKS.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown sample track: ${id}`);
  return found;
}

/** Questions that are the same on every page are taken from the home page list. */
function sharedFaq(...ids: string[]): FaqItem[] {
  return FAQ.filter((item) => ids.includes(item.id));
}

export const BAR_MITZVA: LandingContent = {
  whatsapp: {
    general: waUrl("היי, הגעתי מהעמוד של בר ובת מצווה. אשמח לשמוע על שיר אישי. האירוע בתאריך: "),
    song: waUrl("היי, הגעתי מהעמוד של בר ובת מצווה. אשמח לקבל בית ופזמון לשיר אישי. השיר בשביל: "),
    clip: waUrl("היי, הגעתי מהעמוד של בר ובת מצווה, ומעניין אותי שיר וקליפ. השיר בשביל: "),
  },
  hero: {
    eyebrow: "לכניסה, להקרנה או כמתנה מההורים",
    title: ["שיר לבר ולבת מצווה,", "מהסיפור שלהם"],
    sub: "ספרו לנו על הילד או על הילדה: מה הם אוהבים, מה מצחיק בבית ומה תרצו להגיד להם. מזה אנחנו מכינים שיר אישי, עם השם שלהם.",
    image: {
      src: "/assets/photos/hero-mitzvah-1080.webp",
      srcSet:
        "/assets/photos/hero-mitzvah-720.webp 720w, /assets/photos/hero-mitzvah-1080.webp 1080w",
      width: 1080,
      height: 1350,
      alt: "נערה בבת מצווה רוקדת וצוחקת עם אמא שלה באולם מואר",
      position: "50% 0%",
    },
    track: track("barmitzvah"),
  },
  sample: {
    track: track("barmitzvah"),
    lead: "שיר לדוגמה שהכנו לבר מצווה. לחצו על הכפתור והקשיבו.",
  },
  uses: {
    title: "איפה השיר נכנס באירוע",
    lead: "אפשר לבחור רגע אחד, או להשתמש בו בכולם.",
    items: [
      {
        icon: "entrance",
        title: "בכניסה לאולם",
        text: "השיר מתנגן כשהילד או הילדה נכנסים. לפעמים מתאים לכניסה קטע קצר, ולא כל השיר. קטע כזה לא כלול במחיר, אבל אפשר לשאול אותנו עליו לפני שמזמינים.",
      },
      {
        icon: "screening",
        title: "בהקרנה",
        text: "מראים תמונות מהשנים שעברו, והשיר מתנגן ברקע. אפשר עם מצגת שהכנתם לבד, ואפשר להזמין אצלנו שיר וקליפ מהתמונות שלכם.",
      },
      {
        icon: "gift",
        title: "כמתנה מההורים",
        text: "משמיעים אותו ערב לפני, בבית, רק המשפחה. או מפתיעים באמצע האירוע. הקובץ נשאר אצלכם גם אחרי.",
      },
    ],
  },
  story: {
    title: "מה כדאי לספר לנו",
    lead: "לא צריך לכתוב יפה. כמה שורות או הודעה קולית מספיקות, ועל השאר אנחנו שואלים.",
    items: [
      "השם, ואיך מבטאים אותו",
      "מה הם אוהבים לעשות, ועל מה הם מדברים בלי סוף",
      "רגע אחד שמצחיק את כל המשפחה",
      "רגע אחד שבו הייתם גאים בהם",
      "מי חייב להופיע בשיר: אחים, סבא וסבתא, חבר טוב",
      "משפט אחד שאתם רוצים להגיד להם",
    ],
    tip: "כתבו לנו גם מתי האירוע, ואם תרצו שישיר זמר או זמרת.",
  },
  faq: [
    {
      id: "when",
      q: "מתי כדאי לפנות אליכם?",
      a: `כדאי לפחות שבועיים לפני האירוע. השיר מוכן ${SONG_READY}, והזמן עד שאתם מאשרים את המילים לא נספר. כשפונים מוקדם, יש זמן לקרוא את המילים בנחת ולהעביר את השיר לתקליטן. נשאר פחות זמן? כתבו לנו, ונגיד לכם אם זה אפשרי.`,
    },
    {
      id: "entrance",
      q: "אפשר לקבל קטע קצר לכניסה?",
      a: "אפשר לשאול. במחיר מקבלים את השיר המלא, באורך של עד כ-3 דקות, ולא קטע נפרד לכניסה. כתבו לנו בוואטסאפ לפני שמזמינים, ונגיד לכם אם אפשר להכין גם קטע קצר.",
    },
    {
      id: "bat",
      q: "יש גם שיר לבת מצווה?",
      a: "כן. המילים הן תמיד מהסיפור של מי שחוגג או חוגגת, ואתם בוחרים אם ישיר זמר או זמרת. השיר לדוגמה בעמוד הזה הוא לבר מצווה. עוד לא הכנו דוגמה לבת מצווה.",
    },
    ...sharedFaq("pay", "ai", "cancel"),
  ],
  closing: {
    title: "בר או בת מצווה בדרך? ספרו לנו עליהם.",
    text: `כתבו לנו מתי האירוע, ומשהו קטן על הילד או על הילדה. ${CLOSING_OFFER}`,
  },
};

export const SABA_SAVTA: LandingContent = {
  whatsapp: {
    general: waUrl("היי, הגעתי מהעמוד של סבא וסבתא. אשמח לשמוע על שיר אישי. השיר בשביל: "),
    song: waUrl("היי, הגעתי מהעמוד של סבא וסבתא. אשמח לקבל בית ופזמון לשיר אישי. השיר בשביל: "),
    clip: waUrl("היי, הגעתי מהעמוד של סבא וסבתא, ומעניין אותי שיר וקליפ. השיר בשביל: "),
  },
  hero: {
    eyebrow: "ליום הולדת, או סתם כמתנה",
    title: ["שיר לסבא או לסבתא,", "מכל המשפחה"],
    sub: "כל אחד במשפחה מספר זיכרון קטן. מהזיכרונות אנחנו מכינים שיר אישי, עם השם של סבא או סבתא והמשפטים שרק הם אומרים.",
    image: {
      src: "/assets/photos/hero-grandparents-1080.webp",
      srcSet:
        "/assets/photos/hero-grandparents-720.webp 720w, /assets/photos/hero-grandparents-1080.webp 1080w",
      width: 1080,
      height: 1350,
      alt: "סבא וסבתא במרפסת מקשיבים לשיר מטאבלט שהנכדים מחזיקים, סבא מוחה דמעה",
    },
    track: track("savta80"),
  },
  sample: {
    track: track("savta80"),
    lead: "שיר לדוגמה שהכנו ליום הולדת 80. לחצו על הכפתור והקשיבו.",
  },
  uses: {
    title: "מתי נותנים שיר כזה",
    lead: "שלושה רעיונות פשוטים.",
    items: [
      {
        icon: "birthday",
        title: "ביום הולדת עגול",
        text: "גיל 70, 80 או 90. כולם יושבים סביב השולחן, לוחצים על השמעה, וסבא או סבתא שומעים את הסיפור שלהם.",
      },
      {
        icon: "family",
        title: "מתנה אחת מכולם",
        text: "כל נכד שולח משפט או זיכרון, ומזה אנחנו מכינים את המילים. כך גם מי שגר רחוק יכול להשתתף.",
      },
      {
        icon: "anytime",
        title: "בלי שום סיבה",
        text: "לארוחת שישי, לחג, או סתם כי מתגעגעים. השיר הוא קובץ MP3, ואפשר לשמוע אותו שוב מתי שרוצים.",
      },
    ],
  },
  story: {
    title: "מה לשאול במשפחה",
    lead: "לא צריך לכתוב יפה. מספיקות כמה שורות, או הודעות קוליות מכמה אנשים.",
    items: [
      "השם, ואיך הנכדים קוראים להם",
      "איפה הם גדלו, ואיך הם הכירו",
      "המאכל או המקום שכולם זוכרים",
      "המשפט שהם תמיד אומרים",
      "זיכרון קטן מכל נכד",
      "מי חייב להופיע בשיר: ילדים, נכדים ונינים",
    ],
    tip: "טיפ: פתחו קבוצת וואטסאפ בלי סבא וסבתא, ובקשו מכל אחד זיכרון אחד. אחר כך אדם אחד שולח לנו הכול.",
  },
  faq: [
    {
      id: "many",
      q: "כמה אנשים יכולים להוסיף זיכרונות?",
      a: "כמה שתרצו. הכי נוח שאדם אחד יאסוף הכול, ישלח לנו ויאשר את המילים. לא הכול ייכנס לשיר אחד, אז כתבו לנו מה הכי חשוב לכם.",
    },
    {
      id: "surprise",
      q: "זו הפתעה. איך שומרים על הסוד?",
      a: "אנחנו כותבים רק למי שפנה אלינו, ולא מפרסמים שום שיר או תמונה בלי אישור שלכם בכתב.",
    },
    {
      id: "when",
      q: "מתי כדאי לפנות אליכם?",
      a: `כדאי לפחות שבועיים לפני האירוע, כי לוקח זמן לאסוף זיכרונות מכל המשפחה. השיר מוכן ${SONG_READY}, והזמן עד שאתם מאשרים את המילים לא נספר. נשאר פחות זמן? כתבו לנו, ונגיד לכם אם זה אפשרי.`,
    },
    ...sharedFaq("pay", "ai", "cancel"),
  ],
  closing: {
    title: "לכל סבא וסבתא יש סיפור. בואו נכין ממנו שיר.",
    text: `כתבו לנו למי השיר, ומשהו קטן שאתם אוהבים בהם. ${CLOSING_OFFER}`,
  },
};
