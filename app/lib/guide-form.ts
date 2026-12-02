// Free-guide request form: short, and saved to the same Leads sheet as /apply.
import type { Locale } from "../../i18n-config";
import { Answers, FIELDS, invalidFields, toRow } from "./application-form";

export const GUIDES = {
  strength: { he: "מדריך חיזוק לספורטאי סיבולת", en: "The Endurance Strength Guide", file: "strength-guide" },
  fueling: { he: "מדריך התדלוק לספורט סיבולת", en: "The Endurance Fueling Guide", file: "fueling-guide" },
  countdown: { he: "מדריך הספירה לאחור", en: "The Race Countdown Planner", file: "countdown-planner" },
} as const;
export type GuideId = keyof typeof GUIDES;

export const guideId = (v: unknown): GuideId =>
  typeof v === "string" && v in GUIDES ? (v as GuideId) : "strength";

/** Fields of the guide form, reused from the application form (same validation and sheet labels). */
export const GUIDE_FIELD_IDS = ["name", "email", "phone", "target"];
export const GUIDE_FIELDS = GUIDE_FIELD_IDS.map((id) => {
  const f = FIELDS.find((x) => x.id === id)!;
  return id === "phone" ? { ...f, required: false } : f;
});

export function invalidGuideFields(a: Answers): string[] {
  // Phone is optional here; the shared validator still checks it when filled in.
  const filled = { ...a, phone: a.phone || "0000000", age: "30", why: "-", invest: "notyet" };
  return invalidFields(filled).filter((id) => GUIDE_FIELD_IDS.includes(id));
}

/** Same keys, same order as an /apply row, so the sheet columns stay aligned. */
export function guideRow(a: Answers, guide: GuideId): Record<string, string> {
  const only: Answers = Object.fromEntries(GUIDE_FIELD_IDS.map((id) => [id, a[id] ?? ""]));
  return { ...toRow({ ...only, notes: `ביקש מדריך: ${GUIDES[guide].he}` }) };
}

export const GUIDE_COPY: Record<Locale, Record<string, string>> = {
  he: {
    intro: "ממלאים 4 פרטים, והמדריך נפתח מיד. בחינם.",
    notice: "אין חובה חוקית למסור את הפרטים, אבל בלי שדות החובה לא אוכל לשלוח את המדריך. המידע נמצא אצלי, שחר דהן, ונשמר ב-Google (Sheets ו-Gmail). הוא משמש לשליחת המדריך, ואם סימנת, גם לטיפים ועדכונים. אפשר לעיין במידע, לתקן או לבקש למחוק: coach@shahardahan.com.",
    consent: "קראתי את מדיניות הפרטיות ומסכים שהפרטים יישמרו אצל ספקים מחוץ לישראל, כולל בארה\"ב (Google).",
    marketing: "אשמח לקבל במייל טיפים ועדכונים על אימון סיבולת (פרסומת, גיל 18 ומעלה, אפשר להסיר בכל עת).",
    submit: "לקבלת המדריך",
    doneH: "הנה המדריך",
    doneP: "בהצלחה! יש שאלה על התרגילים? כתוב לי בוואטסאפ.",
    doneCta: "להורדת המדריך",
    applyP: "רוצה תוכנית אימון אישית? בוא נבדוק אם אנחנו מתאימים.",
    applyCta: "לשאלון ההתאמה",
  },
  en: {
    intro: "Fill in 4 details and the guide opens right away. Free.",
    notice: "You have no legal duty to share this, but I can't send the guide without the required fields. I, Shahar Dahan, hold the information and store it with Google (Sheets and Gmail). It's used to send you the guide and, if you tick the box, tips and updates. To see, correct or delete it: coach@shahardahan.com.",
    consent: "I've read the privacy policy and agree that my details are stored with providers outside Israel, including in the US (Google).",
    marketing: "Email me endurance training tips and updates (marketing, 18+, unsubscribe any time).",
    submit: "Get the guide",
    doneH: "Here's your guide",
    doneP: "Enjoy! Questions about the exercises? Text me.",
    doneCta: "Download the guide",
    applyP: "Want a personal training plan? Let's see if we're a fit.",
    applyCta: "Take the 2-minute form",
  },
};
