// Single source of truth for the long-form legal pages (Hebrew, RTL).
//
// NOTE ON STRUCTURE: the existing /accessibility page reads its short text from
// the locale dictionary (main.accessibility). The privacy policy and coaching
// terms are long, multi-section, and identical in both locales (Hebrew only),
// so they live here instead of being duplicated across en.json + he.json. The
// page components themselves match /accessibility exactly (App Router, server
// component, `params: Promise<{ lang }>`). See LEGAL_PAGES_README.md.
//
// [VERIFY] markers below flag anything a lawyer / the client should confirm.
// These are DRAFTS — not legal advice.

export const LEGAL_CONTACT = {
  // Real values already used elsewhere in the site (app/locales/*.json contact.values).
  // [VERIFY] confirm coach@shahardahan.com is the correct inbox for privacy/legal requests.
  email: "coach@shahardahan.com",
  whatsappDisplay: "+972 52-521-6872",
  whatsappDigits: "972525216872",
};

export const DRAFT_NOTE = "טיוטה לבדיקה משפטית — אינו ייעוץ משפטי";

// Replaced by the client before publishing. [VERIFY] set a real date.
export const EFFECTIVE_DATE = "{{EFFECTIVE_DATE}}";

export type LegalLink = { label: string; url: string; note?: string };
export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  links?: LegalLink[];
};
export type LegalDoc = {
  title: string;
  draftNote: string;
  effectiveLabel: string;
  intro: string;
  sections: LegalSection[];
  contactHeading: string;
  contactLines: string[];
};

export const privacyPolicy: LegalDoc = {
  title: "מדיניות פרטיות",
  draftNote: DRAFT_NOTE,
  effectiveLabel: `בתוקף מתאריך: ${EFFECTIVE_DATE}`,
  intro:
    'מדיניות זו מסבירה איזה מידע נאסף כשאתם פונים אליי או מתאמנים איתי, כיצד הוא נשמר ומשמש, ומהן זכויותיכם. "אני" / "המאמן" = שחר דהן, מאמן סיבולת. האתר משמש להצגת השירות וליצירת קשר; אינכם נדרשים להזין באתר עצמו מידע רגיש.',
  sections: [
    {
      heading: "איזה מידע נאסף וכיצד",
      items: [
        "שם וטלפון — כשאתם פונים אליי בוואטסאפ או משאירים פרטים ליצירת קשר.",
        "פרטי תיאום פגישה — שם, אימייל וטלפון שאתם מזינים במערכת קביעת הפגישות Cal.com בעת קביעת שיחת היכרות.",
        "נתוני אימון וביצועים — תוכניות אימון, נתוני אימונים, דופק, עומסים ומידע גופני רלוונטי, הנשמרים בפלטפורמת TrainingPeaks לצורך בניית התוכנית והליווי.",
        "שאלון התאמה באתר — שם, אימייל, טלפון, גיל, מקום מגורים, עיסוק, רקע ספורטיבי, מטרות ותשובות נוספות שתבחרו למסור. התשובות נשמרות ב-Google Sheets ונשלחות אליי באימייל. דיוור נשלח רק למי שאישר זאת בנפרד.",
        "תכתובות — הודעות וואטסאפ, אימייל ופרטים שתבחרו לשתף לצורך הליווי.",
        "נתוני שימוש באתר — האתר אוסף מידע סטטיסטי על אופן השימוש (כגון דפים שנצפו, סוג מכשיר ומקור הגעה) באמצעות Google Analytics. ניתן לבטל את המעקב באמצעות הגדרות הדפדפן או תוסף ההסרה של Google Analytics, והאתר אינו מפעיל כלי פרסום.",
        // [VERIFY] confirm whether Cloudflare (host) retains server/access logs (IP) and for how long.
        "ייתכן שספק האירוח שומר רישומי שרת תפעוליים (כגון כתובת IP) לצורכי אבטחה ותפעול.",
      ],
    },
    {
      heading: "ספקי צד שלישי (מעבדי מידע)",
      paragraphs: [
        "חלק מהמידע מעובד אצל ספקים חיצוניים, כל אחד בהתאם למדיניות הפרטיות שלו:",
      ],
      links: [
        {
          label: "WhatsApp (Meta) — תקשורת ויצירת קשר",
          url: "https://www.whatsapp.com/legal/privacy-policy",
        },
        {
          label: "Cal.com — תיאום וקביעת פגישות",
          url: "https://cal.com/privacy",
        },
        {
          label: "Google (Sheets, Gmail) — שמירת תשובות השאלון ושליחת התראה",
          url: "https://policies.google.com/privacy",
        },
        {
          // [VERIFY] current TrainingPeaks privacy policy URL.
          label: "TrainingPeaks — אחסון וניהול תוכניות ונתוני אימון",
          url: "https://www.trainingpeaks.com/privacy-policy/",
        },
        {
          // [VERIFY] current ImageKit privacy policy URL.
          label: "ImageKit — אחסון והצגת תמונות באתר",
          url: "https://imagekit.io/privacy-policy/",
        },
        {
          // [VERIFY] confirm Cloudflare is the host and link its current policy.
          label: "Cloudflare — אירוח האתר והגשתו",
          url: "https://www.cloudflare.com/privacypolicy/",
        },
        {
          label: "Google Analytics (Google) — ניתוח תנועה סטטיסטי באתר, בכפוף להסכמתכם",
          url: "https://policies.google.com/privacy",
        },
      ],
    },
    {
      heading: "מידע אימון ומידע הסמוך לבריאות",
      paragraphs: [
        "TrainingPeaks מחזיק נתוני אימון ומידע הסמוך למידע בריאותי (כגון דופק, משקל ומגבלות גופניות). מידע זה מעובד אך ורק לצורך מתן שירות האימון והליווי, ולא לכל מטרה אחרת.",
      ],
    },
    {
      heading: "עוגיות ואנליטיקה",
      paragraphs: [
        "האתר משתמש בעוגיות של Google Analytics לצורך מדידת תנועה וניתוח אופן השימוש באתר.",
        "ניתן לחסום או למחוק עוגיות אלה דרך הגדרות הדפדפן, או באמצעות תוסף ההסרה הרשמי של Google Analytics (Google Analytics Opt-out Browser Add-on).",
        "עוגיות החיוניות לתפעולו התקין של האתר עשויות להיטען ללא תלות בבחירתכם.",
      ],
    },
    {
      heading: "למה המידע משמש",
      items: [
        "ליצירת קשר ולמענה לפניות.",
        "לקביעת שיחות ופגישות.",
        "לבניית תוכנית אימון אישית, מעקב והתאמות.",
        "אינני מוכר ואינני משכיר את המידע לצדדים שלישיים.",
      ],
    },
    {
      heading: "תשלומים",
      paragraphs: [
        // [VERIFY] TAKES_ONLINE_PAYMENT assumed FALSE. Confirm payment is handled
        // off-site (bank transfer / Bit / in person) and that no card data touches the site.
        "באתר זה לא מתבצעת גביית תשלום, והאתר אינו אוסף ואינו שומר פרטי כרטיס אשראי. ככל שתתבצע התקשרות בתשלום, הסדרי התשלום ייעשו בנפרד ומחוץ לאתר.",
      ],
    },
    {
      heading: "שמירת המידע",
      paragraphs: [
        // [VERIFY] set an actual retention period / policy.
        "המידע נשמר כל עוד נדרש לצורך מתן השירות והקשר איתכם, ולאחר מכן נמחק או נשמר רק ככל שנדרש על-פי דין.",
      ],
    },
    {
      heading: "הזכויות שלכם",
      paragraphs: [
        // [VERIFY] Protection of Privacy Law, 5741-1981 is the correct Israeli statute;
        // confirm exact rights wording with a lawyer (no section numbers fabricated here).
        'בהתאם לחוק הגנת הפרטיות, התשמ"א–1981, עומדת לכם הזכות לעיין במידע שנאסף עליכם, לבקש לתקנו ולבקש למחוק אותו.',
        // [VERIFY] PPA name/contact channel.
        "אם אינכם מרוצים מאופן הטיפול בפנייתכם, ניתן לפנות לרשות להגנת הפרטיות שבמשרד המשפטים.",
      ],
    },
    {
      heading: "עדכונים למדיניות",
      paragraphs: [
        "מדיניות זו עשויה להתעדכן מעת לעת. הגרסה המעודכנת תפורסם בעמוד זה.",
      ],
    },
  ],
  contactHeading: "יצירת קשר בנושא פרטיות",
  contactLines: [
    `אימייל: ${LEGAL_CONTACT.email}`,
    `וואטסאפ: ${LEGAL_CONTACT.whatsappDisplay}`,
  ],
};

export const coachingTerms: LegalDoc = {
  title: "תקנון ואחריות",
  draftNote: DRAFT_NOTE,
  effectiveLabel: `בתוקף מתאריך: ${EFFECTIVE_DATE}`,
  intro:
    'תקנון זה מסדיר את השימוש בשירותי האימון והליווי של שחר דהן ("המאמן"). עצם ההתקשרות וקבלת השירות מהווים הסכמה לתנאים שלהלן. אנא קראו אותם בעיון — במיוחד את הסעיפים שעניינם בריאות, מודעות לסיכון ואחריות.',
  sections: [
    {
      heading: "מהות השירות",
      items: [
        "השירות הוא אימון אישי, הכוונה וליווי בתחומי הסיבולת, הכושר והביצועים (טריאתלון, ריצה, רכיבת כביש ואופני שטח), לרבות בניית תוכניות ב-TrainingPeaks ומעקב שוטף.",
        "השירות אינו טיפול רפואי, אינו פיזיותרפיה ואינו אבחון רפואי. המאמן הוא מאמן מוסמך — לא רופא, לא פיזיותרפיסט ולא איש מקצוע רפואי — וההנחיות הן הכוונת כושר וסיבולת כללית בלבד.",
      ],
    },
    {
      heading: "בריאות והתייעצות רפואית",
      paragraphs: [
        "לפני תחילת כל תוכנית אימונים יש להתייעץ עם רופא, לקבל אישור להתאמן ולוודא שאתם כשירים מבחינה בריאותית.",
        "הדבר חשוב במיוחד בחזרה מפציעה, לאחר ניתוח או כשקיים מצב רפואי. הליווי אצל המאמן אינו תחליף לשיקום רפואי, לפיזיותרפיה או להוראות הצוות הרפואי המטפל בכם — יש לפעול תמיד על-פי הנחיות הרופא או הפיזיותרפיסט.",
        "עליכם לעדכן את המאמן בכל מגבלה, פציעה, כאב או שינוי במצב הבריאותי. בכל סימן מדאיג — כאב, סחרחורת, קוצר נשימה וכדומה — יש להפסיק מיד את הפעילות ולפנות לקבלת טיפול רפואי.",
      ],
    },
    {
      heading: "הצהרת מודעות לסיכון",
      paragraphs: [
        "פעילות סיבולת — טריאתלון, ריצה, שחייה, רכיבת כביש ואופני שטח — כרוכה בסיכון מובנה לפציעה, ובמקרים נדירים אף לפגיעה חמורה.",
        "המתאמן מבין סיכונים אלה, בוחר להתאמן מרצונו החופשי ועל אחריותו בלבד, ומצהיר כי הוא כשיר מבחינה רפואית לבצע את הפעילות.",
      ],
    },
    {
      heading: "הגבלת אחריות ושיפוי",
      paragraphs: [
        // [VERIFY] liability cap / indemnification scope — the key clause; have a lawyer review.
        "המאמן לא יישא באחריות לכל נזק, פציעה, הפסד או הוצאה הנובעים מהשתתפות באימונים, מביצוע התוכנית או מהסתמכות על ההנחיות — למעט במקרים שבהם הדין אינו מתיר להגביל אחריות.",
        "המתאמן מסכים לשפות את המאמן בגין כל תביעה או דרישה של צד שלישי הנובעת משימוש בשירות בניגוד לתקנון זה או להנחיות שניתנו.",
        "אין באמור כדי לגרוע מזכויות שאינן ניתנות לוויתור על-פי דין.",
      ],
    },
    {
      heading: "קביעת פגישות, ביטולים ואי-הגעה",
      items: [
        "קביעת שיחות ופגישות מתבצעת דרך מערכת Cal.com.",
        // [VERIFY] actual cancellation window.
        "ביטול או שינוי מועד — יש להודיע מראש זמן סביר (לדוגמה, עד 24 שעות לפני המועד).",
        // [VERIFY] no-show policy.
        "אי-הגעה ללא הודעה מוקדמת עלולה להיחשב כמימוש הפגישה.",
        // [VERIFY] refund policy; assumes no online payment via the site.
        "באתר אין גביית תשלום מקוונת. ככל ששולם עבור שירות, מדיניות ההחזרים תיקבע במסגרת הסכם ההתקשרות בין הצדדים.",
      ],
    },
    {
      heading: "תוכן וקניין רוחני",
      paragraphs: [
        "תוכניות האימון, החומרים והתכנים הנמסרים הם רכושו של המאמן ומיועדים לשימושכם האישי בלבד; אין להעבירם, לשכפלם או לשתפם ללא אישור מראש ובכתב.",
      ],
    },
    {
      heading: "שינויים בתקנון",
      paragraphs: [
        "המאמן רשאי לעדכן תקנון זה מעת לעת. הגרסה המעודכנת תפורסם בעמוד זה.",
      ],
    },
    {
      heading: "דין חל וסמכות שיפוט",
      paragraphs: [
        // [VERIFY] preferred venue (which district courts).
        "על תקנון זה ועל ההתקשרות יחולו דיני מדינת ישראל, וסמכות השיפוט הבלעדית תהיה נתונה לבתי המשפט המוסמכים בישראל.",
      ],
    },
  ],
  contactHeading: "יצירת קשר",
  contactLines: [
    `אימייל: ${LEGAL_CONTACT.email}`,
    `וואטסאפ: ${LEGAL_CONTACT.whatsappDisplay}`,
  ],
};
