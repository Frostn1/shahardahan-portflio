// Lead application form: single source of truth for the page and the API route.
import type { Locale } from "../../i18n-config";

type Text = Record<Locale, string>;
export type Option = { id: string; label: Text };
export type Field = {
  id: string;
  label: Text;
  type: "text" | "email" | "tel" | "number" | "textarea" | "single" | "multi";
  required?: boolean;
  /** Asked only when the applicant is 16-17. */
  minorOnly?: boolean;
  options?: Option[];
  autoComplete?: string;
};

const t = (he: string, en: string): Text => ({ he, en });
const o = (id: string, he: string, en: string): Option => ({ id, label: t(he, en) });

export const FIELDS: Field[] = [
  { id: "name", type: "text", required: true, autoComplete: "name", label: t("שם מלא", "Full name") },
  { id: "email", type: "email", required: true, autoComplete: "email", label: t("אימייל", "Email") },
  { id: "phone", type: "tel", required: true, autoComplete: "tel", label: t("נייד", "Mobile") },
  { id: "age", type: "number", required: true, label: t("גיל (16+)", "Age (16+)") },
  { id: "parentName", type: "text", required: true, minorOnly: true, label: t("שם ההורה", "Parent's name") },
  { id: "parentEmail", type: "email", required: true, minorOnly: true, label: t("אימייל של ההורה", "Parent's email") },
  { id: "location", type: "text", required: true, label: t("מקום מגורים", "Where do you live?") },
  {
    id: "sport", type: "multi", required: true, label: t("מה הענף שלך?", "Your sport"),
    options: [
      o("tri", "טריאתלון", "Triathlon"),
      o("road", "רכיבת כביש", "Road cycling"),
      o("mtb", "אופני שטח", "MTB"),
    ],
  },
  {
    id: "level", type: "single", required: true, label: t("איפה אתה היום?", "Where are you today?"),
    options: [
      o("beginner", "מתחיל", "Beginner"),
      o("training", "מתאמן בלי תחרויות", "I train but don't race"),
      o("raced", "כבר התחריתי", "I've raced before"),
      o("regular", "מתחרה קבוע", "I race regularly"),
    ],
  },
  {
    id: "target", type: "multi", required: true, label: t("לאן אתה מכוון?", "What are you aiming for?"),
    options: [
      o("short", "ספרינט או אולימפי", "Sprint or Olympic"),
      o("half", "חצי איש ברזל (70.3)", "70.3"),
      o("full", "איש ברזל", "Ironman"),
      o("road", "מרוץ כביש או גראן פונדו", "Road race or gran fondo"),
      o("mtb", "מרתון MTB או מרוץ שלבים", "MTB marathon or stage race"),
      o("unsure", "עוד לא החלטתי", "Not sure yet"),
    ],
  },
  { id: "race", type: "text", label: t("שם התחרות והתאריך, אם יש", "Race name and date, if you have one") },
  {
    id: "goal", type: "single", required: true, label: t("מה המטרה?", "Main goal"),
    options: [
      o("finish", "לסיים את הראשונה שלי", "Finish my first"),
      o("improve", "לשפר תוצאה", "Improve my result"),
      o("podium", "פודיום או כרטיס לאליפות", "Podium or championship qualification"),
      o("return", "לחזור אחרי הפסקה או פציעה", "Come back after a break or injury"),
    ],
  },
  { id: "why", type: "textarea", required: true, label: t("למה זה חשוב לך, ולמה עכשיו?", "Why does this matter to you, and why now?") },
  { id: "coach", type: "textarea", label: t("עבדת עם מאמן? מה עבד ומה לא?", "Worked with a coach before? What worked, what didn't?") },
  {
    id: "invest", type: "single", required: true,
    label: t("ליווי אישי הוא השקעה חודשית קבועה. איפה אתה?", "1:1 coaching is an ongoing monthly investment. Where are you?"),
    options: [
      o("ready", "מוכן להשקיע ולהתחיל", "Ready to invest and start"),
      o("talk", "מוכן, אחרי שנדבר", "Ready, after we talk"),
      o("notyet", "עדיין לא", "Not yet"),
    ],
  },
  { id: "notes", type: "textarea", label: t("משהו נוסף שחשוב שאדע?", "Anything else I should know?") },
];

export type Answers = Record<string, string | string[]>;

export const MAX_TEXT = 1500;

export function isMinor(a: Answers): boolean {
  const s = typeof a.age === "string" ? a.age.trim() : "";
  return s === "16" || s === "17";
}

/** Returns the ids of invalid fields. Used in the browser and on the server. */
export function invalidFields(a: Answers): string[] {
  const minor = isMinor(a);
  return FIELDS.filter((f) => {
    if (f.minorOnly && !minor) return false;
    const v = a[f.id];
    if (f.type === "multi") {
      const list = Array.isArray(v) ? v : [];
      return (f.required && !list.length) || list.some((x) => !f.options!.some((op) => op.id === x));
    }
    const s = typeof v === "string" ? v.trim() : "";
    if (!s) return !!f.required;
    if (s.length > MAX_TEXT) return true;
    if (f.type === "single") return !f.options!.some((op) => op.id === s);
    if (f.type === "email") return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
    if (f.type === "tel") return s.replace(/\D/g, "").length < 7;
    if (f.type === "number") return !/^\d{1,3}$/.test(s) || +s < 16 || +s > 100;
    return false;
  }).map((f) => f.id);
}

/** Flat row for the sheet: option labels always in Hebrew, so it sorts as one list. */
export function toRow(a: Answers): Record<string, string> {
  return Object.fromEntries(
    FIELDS.filter((f) => !f.minorOnly).map((f) => {
      const v = a[f.id];
      const ids = Array.isArray(v) ? v : [v ?? ""];
      const value = f.options
        ? ids.map((id) => f.options!.find((op) => op.id === id)?.label.he ?? "").join(", ")
        : String(v ?? "").trim();
      return [f.label.he, value];
    }),
  );
}

/** Appended after every other column, so older rows in the sheet stay aligned. */
export function parentRow(a: Answers): Record<string, string> {
  const minor = isMinor(a);
  const val = (id: string) => (minor ? String(a[id] ?? "").trim() : "");
  return {
    "שם ההורה": val("parentName"),
    "אימייל ההורה": val("parentEmail"),
    "אישור הורה": minor ? "סומן" : "",
  };
}

export const COPY: Record<Locale, Record<string, string>> = {
  he: {
    h: "בוא נבדוק אם אנחנו מתאימים",
    intro: "אני עובד עם מספר מצומצם של ספורטאים. 2 דקות למלא, ואחזור אליך אישית.",
    back: "חזרה",
    multi: "אפשר לבחור כמה",
    notice: "אין חובה חוקית למסור את הפרטים, אבל בלי שדות החובה לא אוכל לטפל בפנייה. המידע נמצא אצלי, שחר דהן, ונשמר ב-Google (Sheets ו-Gmail). הוא משמש ליצירת קשר ולבדיקת התאמה לליווי. אפשר לעיין במידע, לתקן או לבקש למחוק: coach@shahardahan.com. אל תכתוב כאן מידע רפואי.",
    parentOk: "ההורה שלי קרא את הפרטים כאן ומסכים שאשלח את הפנייה ושיחזרו לשנינו.",
    minorFitP: "בחר זמן לשיחת היכרות של 30 דק', יחד עם ההורה.",
    consent: "קראתי את מדיניות הפרטיות, מאשר שיחזרו אליי לגבי הפנייה ומסכים שהפרטים יישמרו אצל ספקים מחוץ לישראל, כולל בארה\"ב (Google).",
    privacy: "מדיניות הפרטיות",
    marketing: "אשמח לקבל גם טיפים ועדכונים.",
    submit: "שלח",
    sending: "שולח...",
    invalid: "חסר פרט או שמשהו לא תקין בשדה המסומן.",
    failed: "השליחה לא הצליחה והתשובות לא נשמרו. נסה שוב או כתוב לי בוואטסאפ.",
    fitH: "קיבלתי, תודה.",
    fitP: "בחר זמן לשיחת היכרות של 30 דק'.",
    fitCta: "לבחירת זמן",
    laterH: "תודה על הכנות.",
    laterP: "בינתיים הנה מדריך התדלוק שלי, במתנה.",
    laterCta: "להורדת המדריך",
  },
  en: {
    h: "Let's see if we're a fit",
    intro: "I work with a small number of athletes. It takes 2 minutes, and I'll get back to you personally.",
    back: "Back",
    multi: "Choose any",
    notice: "You have no legal duty to share this, but I can't handle your application without the required fields. I, Shahar Dahan, hold the information and store it with Google (Sheets and Gmail). It's used to contact you and check if coaching is a fit. To see, correct or delete it: coach@shahardahan.com. Please don't include medical details here.",
    parentOk: "My parent has read this page and agrees that I send this application and that both of us may be contacted.",
    minorFitP: "Pick a time for a 30-minute intro call, together with your parent.",
    consent: "I've read the privacy policy, agree to be contacted about my application, and agree that my details are stored with providers outside Israel, including in the US (Google).",
    privacy: "Privacy policy",
    marketing: "Send me training tips and updates too.",
    submit: "Apply",
    sending: "Sending...",
    invalid: "Something is missing or invalid in the marked field.",
    failed: "Sending failed and your answers were not saved. Try again or message me on WhatsApp.",
    fitH: "Got it, thank you.",
    fitP: "Pick a time for a 30-minute intro call.",
    fitCta: "Pick a time",
    laterH: "Thanks for being honest.",
    laterP: "Here's my fueling guide, on me.",
    laterCta: "Get the guide",
  },
};
