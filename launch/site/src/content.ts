// All visible copy and links for the "שיר לרגע" landing page live here, so the
// owner can change a price or a sentence in one place.

const WA_PHONE = "972552812632";
const WA_MESSAGE = "היי, הגעתי מהאתר ואשמח לשמוע על שיר אישי";

export const WHATSAPP_URL = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(WA_MESSAGE)}`;

/** One label for the "talk to us on WhatsApp" intent, reused everywhere. */
export const WHATSAPP_LABEL = "דברו איתנו בוואטסאפ";

export const SITE_URL = "https://shirlarega.higgsfield.app";

export type SampleTrack = {
  id: string;
  title: string;
  meta: string;
  src: string;
  /** Length in seconds, shown before the file is loaded. */
  duration: number;
};

export const SAMPLE_TRACKS: SampleTrack[] = [
  {
    id: "barmitzvah",
    title: "היום אתה בר מצווה",
    meta: "שיר לבר המצווה של איתי · שירה: זמר",
    src: "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lz2YuGPFqyF5oXg61lPmHQx6jA/aefb7d5e-1416-4de8-948b-c26de205ef3e.mp3",
    duration: 143,
  },
  {
    id: "savta80",
    title: "שמונים, סבתא רחל",
    meta: "יום הולדת 80 לסבתא · שירה: זמרת",
    src: "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lz2YuGPFqyF5oXg61lPmHQx6jA/f621e063-2d0f-46a2-965d-d37fb7c4f94c.mp3",
    duration: 171,
  },
  {
    id: "wedding",
    title: "את הבית שלי",
    meta: "חתן שר לנועה בחתונה · שירה: זמר",
    src: "https://d2ol7oe51mr4n9.cloudfront.net/user_3Lz2YuGPFqyF5oXg61lPmHQx6jA/69011701-888e-4c6e-a115-d2d3eee9abb2.mp3",
    duration: 179,
  },
];

export const STEPS = [
  {
    title: "מספרים לנו את הסיפור",
    text: "עונים על כמה שאלות קצרות: למי השיר, לאיזה אירוע, ואילו זיכרונות ושמות חייבים להיכנס. אפשר גם בהודעות קוליות.",
  },
  {
    title: "מאשרים את המילים",
    text: "אנחנו כותבים את המילים מהסיפור שלכם ושולחים לכם לאישור. רוצים לשנות משהו? יש תיקון אחד בלי תוספת תשלום.",
  },
  {
    title: "מקבלים 2 גרסאות לבחירה",
    text: "תוך 3 ימי עבודה מגיעות אליכם שתי גרסאות של השיר, ובוחרים את זו שהכי מרגשת אתכם.",
  },
];

export const OCCASIONS = [
  { icon: "barmitzvah", name: "בר ובת מצווה", text: "לכניסה, להקרנה או כמתנה מההורים" },
  { icon: "birthday", name: "ימי הולדת", text: "יום הולדת עגול, או סתם כי בא לכם לרגש" },
  { icon: "wedding", name: "חתונות", text: "לכניסה לחופה, או כהפתעה לבן או לבת הזוג" },
  { icon: "anniversary", name: "ימי נישואים", text: "כל השנים ביחד, בשיר אחד" },
  { icon: "grandparents", name: "מתנה לסבא ולסבתא", text: "הסיפור של המשפחה, מכל הנכדים" },
  { icon: "thanks", name: "פרידה או תודה", text: "למורה, לצוות, או למי שהיה שם בשבילכם" },
];

export const FAQ = [
  {
    q: "כמה זמן זה לוקח?",
    a: "שיר אישי מוכן תוך 3 ימי עבודה מהתשלום ומהרגע שקיבלנו את כל הפרטים. שיר וקליפ מוכנים תוך 4 ימי עבודה. צריכים מהר יותר? באקספרס השיר אצלכם תוך 24 שעות, בתוספת של ₪100.",
  },
  {
    q: "אפשר לשנות מילים?",
    a: "כן. לפני שמפיקים את השיר אתם מקבלים את המילים לאישור, ויש תיקון אחד במילים בלי תוספת תשלום.",
  },
  {
    q: "מה צריך לשלוח לכם?",
    a: "תשובות קצרות לכמה שאלות: למי השיר ולאיזה אירוע, איך מבטאים את השם, כמה זיכרונות וסיפורים קטנים, שמות שחייבים להופיע, ומי תרצו שישיר, זמר או זמרת. אפשר לענות בהודעות קוליות. לשיר עם קליפ שולחים גם 6 עד 10 תמונות. אנחנו לא מפרסמים שום שיר או תמונה בלי אישור שלכם בכתב.",
  },
  {
    q: "איך משלמים?",
    a: "בביט (Bit), מראש. אחרי התשלום מתחילים לכתוב, והמילים מגיעות אליכם לאישור תוך יום עבודה.",
  },
  {
    q: "איך השירים נוצרים?",
    a: "את המילים אנחנו כותבים ועורכים בעצמנו, מתוך הסיפור שלכם. את המוזיקה והשירה אנחנו מפיקים בעזרת כלי בינה מלאכותית (AI).",
  },
  {
    q: "אפשר לבטל הזמנה?",
    a: "כל שיר נכתב בהזמנה אישית, ולכן אחרי שמתחילים לעבוד אי אפשר לבטל. אם משהו במילים לא מרגיש לכם נכון, בשביל זה יש תיקון.",
  },
];

export const AI_DISCLOSURE =
  "השירים נוצרים בעזרת כלי בינה מלאכותית (AI). את המילים אנחנו כותבים ועורכים לפי הסיפור שלכם. השמות והסיפורים בשירים לדוגמה בדויים.";
