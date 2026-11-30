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

export type LegalLink = { label: string; url: string; note?: string };
export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  links?: LegalLink[];
};
export type LegalDoc = {
  title: string;
  draftNote?: string;
  effectiveLabel: string;
  intro: string;
  sections: LegalSection[];
  contactHeading: string;
  contactLines: string[];
};

export const privacyPolicy: LegalDoc = {
  title: "מדיניות פרטיות",
  effectiveLabel: "בתוקף מתאריך: 30 בנובמבר 2026",
  intro:
    'מדיניות זו מסבירה איזה מידע נאסף כשאתם פונים אליי או מתאמנים איתי, כיצד הוא נשמר ומשמש, ומהן זכויותיכם. "אני" / "המאמן" = שחר דהן, מאמן סיבולת. האתר משמש להצגת השירות וליצירת קשר; אינכם נדרשים להזין באתר עצמו מידע רגיש.',
  sections: [
    {
      heading: "איזה מידע נאסף וכיצד",
      items: [
        "שם וטלפון — כשאתם פונים אליי בוואטסאפ או משאירים פרטים ליצירת קשר.",
        "פרטי תיאום פגישה — שם, אימייל וטלפון שאתם מזינים במערכת קביעת הפגישות Cal.com בעת קביעת שיחת היכרות.",
        "נתוני אימון וביצועים — תוכניות אימון, נתוני אימונים, דופק, עומסים ומידע גופני רלוונטי, הנשמרים בפלטפורמת TrainingPeaks לצורך בניית התוכנית והליווי.",
        "שאלון התאמה באתר — שם, אימייל, טלפון, גיל, מקום מגורים, רקע ספורטיבי, מטרות ותשובות נוספות שתבחרו למסור. התשובות נשמרות ב-Google Sheets ונשלחות אליי באימייל, אצל ספקים מחוץ לישראל, כולל בארה\"ב. אין חובה חוקית למסור אותן, אך בלי שדות החובה לא אוכל לטפל בפנייה.",
        "גיל 16-17: הפנייה דורשת הסכמת הורה. נשמרים גם שם ההורה והאימייל שלו, ליצירת קשר לגבי הפנייה, ולא נשלח דיוור. הורה יכול לעיין במידע, לתקנו או לבקש למחוק אותו: coach@shahardahan.com. השאלון אינו מיועד למי שטרם מלאו לו 16.",
        "דיוור (טיפים ועדכונים) נשלח רק למי שאישר זאת בנפרד. אפשר להסיר את עצמכם בכל עת באמצעות הקישור או הכתובת שבהודעה, או בפנייה ל-coach@shahardahan.com.",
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
          label: "Google Analytics (Google) — ניתוח תנועה סטטיסטי באתר",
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
        "האתר משתמש בעוגיות של Google Analytics לצורך מדידת תנועה וניתוח אופן השימוש באתר. Google Analytics פועל עם טעינת האתר, ללא בקשת הסכמה נפרדת.",
        "צדדים שלישיים, כגון Google, עשויים לאסוף מידע על פעילותכם המקוונת לאורך זמן ובאתרים שונים בעת השימוש באתר. האתר אינו מגיב לאותות Do Not Track של הדפדפן.",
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
        'בהתאם לחוק הגנת הפרטיות, התשמ"א–1981, עומדת לכם הזכות לעיין במידע שנאסף עליכם, לבקש לתקנו ולבקש למחוק אותו. לפנייה: coach@shahardahan.com.',
        // [VERIFY] PPA name/contact channel.
        "אם אינכם מרוצים מאופן הטיפול בפנייתכם, ניתן לפנות לרשות להגנת הפרטיות שבמשרד המשפטים.",
      ],
    },
    {
      heading: "עדכונים למדיניות",
      paragraphs: [
        "מדיניות זו עשויה להתעדכן מעת לעת. הגרסה המעודכנת תפורסם בעמוד זה, ותאריך התחילה שבראשו יעודכן.",
      ],
    },
  ],
  contactHeading: "יצירת קשר בנושא פרטיות",
  contactLines: [
    `אימייל: ${LEGAL_CONTACT.email}`,
    `וואטסאפ: ${LEGAL_CONTACT.whatsappDisplay}`,
  ],
};

// English version of the privacy policy. Keep in step with the Hebrew above.
export const privacyPolicyEn: LegalDoc = {
  title: "Privacy Policy",
  effectiveLabel: "Effective date: November 30, 2026",
  intro:
    'This policy explains what information is collected when you contact me or train with me, how it is kept and used, and what your rights are. "I" / "the coach" means Shahar Dahan, endurance coach. The site presents the service and lets you get in touch; you are not asked to enter sensitive information on the site itself.',
  sections: [
    {
      heading: "What is collected and how",
      items: [
        "Name and phone number: when you contact me on WhatsApp or leave your details.",
        "Booking details: the name, email and phone number you enter in Cal.com when you book an intro call.",
        "Training and performance data: training plans, workout data, heart rate, training load and relevant physical information, kept in TrainingPeaks to build your plan and coach you.",
        "Application form on the site: name, email, phone, age, where you live, sports background, goals and any other answers you choose to give. Answers are stored in Google Sheets and sent to me by email, with providers outside Israel, including in the US. You have no legal duty to provide them, but I can't handle your application without the required fields.",
        "Ages 16-17: a parent must agree to the application. The parent's name and email are also kept, to contact them about the application, and no marketing is sent. A parent may ask to see, correct or delete the information: coach@shahardahan.com. The form is not meant for anyone under 16.",
        "Marketing emails (tips and updates) are sent only if you separately agreed. You can unsubscribe at any time using the link or address in the message, or by writing to coach@shahardahan.com.",
        "Correspondence: WhatsApp messages, emails and details you choose to share for coaching.",
        "Site usage data: statistics on how the site is used (such as pages viewed, device type and where you came from), through Google Analytics. You can stop this with your browser settings or the Google Analytics opt-out add-on. The site runs no advertising tools.",
        "The hosting provider may keep operational server logs (such as IP address) for security and operations.",
      ],
    },
    {
      heading: "Third-party providers",
      paragraphs: ["Some information is processed by outside providers, each under its own privacy policy:"],
      links: [
        { label: "WhatsApp (Meta): messaging and contact", url: "https://www.whatsapp.com/legal/privacy-policy" },
        { label: "Cal.com: scheduling calls", url: "https://cal.com/privacy" },
        { label: "Google (Sheets, Gmail): storing form answers and sending a notification", url: "https://policies.google.com/privacy" },
        { label: "TrainingPeaks: storing and managing training plans and data", url: "https://www.trainingpeaks.com/privacy-policy/" },
        { label: "ImageKit: storing and serving site images", url: "https://imagekit.io/privacy-policy/" },
        { label: "Cloudflare: hosting and serving the site", url: "https://www.cloudflare.com/privacypolicy/" },
        { label: "Google Analytics (Google): site traffic statistics", url: "https://policies.google.com/privacy" },
      ],
    },
    {
      heading: "Training and health-related information",
      paragraphs: [
        "TrainingPeaks holds training data and health-related information (such as heart rate, weight and physical limitations). It is used only to provide the coaching service and for nothing else.",
      ],
    },
    {
      heading: "Cookies and analytics",
      paragraphs: [
        "The site uses Google Analytics cookies to measure traffic and understand how the site is used. Google Analytics runs when the site loads, without asking for separate consent.",
        "Third parties such as Google may collect information about your online activity over time and across different sites when you use this site. The site does not respond to browser Do Not Track signals.",
        "You can block or delete these cookies in your browser settings, or with Google's official Google Analytics Opt-out Browser Add-on.",
        "Cookies needed for the site to work may load regardless of your choice.",
      ],
    },
    {
      heading: "How the information is used",
      items: [
        "To get in touch and answer inquiries.",
        "To schedule calls and meetings.",
        "To build, monitor and adjust a personal training plan.",
        "I do not sell or rent the information to third parties.",
      ],
    },
    {
      heading: "Payments",
      paragraphs: [
        "No payments are taken on this site, and it does not collect or store credit card details. Any payment arrangements are made separately, outside the site.",
      ],
    },
    {
      heading: "How long information is kept",
      paragraphs: [
        "Information is kept as long as needed to provide the service and stay in contact with you, and is then deleted or kept only as required by law.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "Under Israel's Protection of Privacy Law, 5741-1981, you may ask to see the information collected about you, to correct it and to delete it. Write to coach@shahardahan.com.",
        "If you are not satisfied with how your request was handled, you may contact the Privacy Protection Authority at Israel's Ministry of Justice.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "This policy may be updated from time to time. The updated version will be posted on this page, with a new effective date at the top.",
      ],
    },
  ],
  contactHeading: "Privacy contact",
  contactLines: [`Email: ${LEGAL_CONTACT.email}`, `WhatsApp: ${LEGAL_CONTACT.whatsappDisplay}`],
};

export const coachingTerms: LegalDoc = {
  title: "תקנון ואחריות",
  effectiveLabel: "בתוקף מתאריך: 30 בנובמבר 2026",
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
        "המתאמן מבין סיכונים אלה, בוחר להתאמן מרצונו החופשי ומצהיר כי הוא כשיר מבחינה רפואית לבצע את הפעילות.",
      ],
    },
    {
      heading: "הגבלת אחריות ושיפוי",
      paragraphs: [
        // [VERIFY] liability cap / indemnification scope — the key clause; have a lawyer review.
        "המאמן אינו נוכח באימונים ואינו מפקח עליהם בזמן אמת. המתאמן אחראי לבצע את האימון בתנאים בטוחים, להפסיק בעת הצורך ולמסור מידע רפואי נכון ומעודכן.",
        "ככל שהדין מתיר, המאמן לא יישא באחריות לנזק שנגרם מהסיכונים הטבועים בפעילות, ממידע שגוי שמסר המתאמן או מביצוע שלא לפי ההנחיות. אין באמור כדי לפטור את המאמן מאחריות שהדין אינו מתיר לפטור ממנה, לרבות אחריות לנזק גוף.",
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
        "על תקנון זה ועל ההתקשרות יחולו דיני מדינת ישראל. אין באמור כדי לגרוע מזכויות, לרבות הזכות לפנות לבית משפט, שדין מקום מגוריו של המתאמן מקנה לו ואינו מתיר לוותר עליהן.",
      ],
    },
  ],
  contactHeading: "יצירת קשר",
  contactLines: [
    `אימייל: ${LEGAL_CONTACT.email}`,
    `וואטסאפ: ${LEGAL_CONTACT.whatsappDisplay}`,
  ],
};

// English version of the coaching terms. Keep in step with the Hebrew above.
export const coachingTermsEn: LegalDoc = {
  title: "Terms and Liability",
  effectiveLabel: "Effective date: November 30, 2026",
  intro:
    'These terms govern the use of the coaching services of Shahar Dahan ("the coach"). Engaging the coach and receiving the service constitutes agreement to the terms below. Please read them carefully, especially the sections on health, awareness of risk and liability.',
  sections: [
    {
      heading: "The service",
      items: [
        "The service is personal coaching, guidance and support in endurance, fitness and performance (triathlon, running, road cycling and mountain biking), including building plans in TrainingPeaks and ongoing follow-up.",
        "The service is not medical treatment, physiotherapy or medical diagnosis. The coach is a certified coach, not a doctor, physiotherapist or medical professional, and the guidance is general fitness and endurance guidance only.",
      ],
    },
    {
      heading: "Health and medical advice",
      paragraphs: [
        "Before starting any training plan you must consult a doctor, get clearance to train and make sure you are medically fit.",
        "This is especially important when returning from injury, after surgery or when you have a medical condition. Coaching does not replace medical rehabilitation, physiotherapy or the instructions of the medical team treating you. Always follow the instructions of your doctor or physiotherapist.",
        "You must tell the coach about any limitation, injury, pain or change in your health. At any worrying sign, such as pain, dizziness or shortness of breath, stop immediately and seek medical care.",
      ],
    },
    {
      heading: "Awareness of risk",
      paragraphs: [
        "Endurance activity (triathlon, running, swimming, road cycling and mountain biking) carries an inherent risk of injury and, in rare cases, serious harm.",
        "The athlete understands these risks, chooses to train of their own free will and declares that they are medically fit for the activity.",
      ],
    },
    {
      heading: "Limitation of liability and indemnity",
      paragraphs: [
        "The coach is not present at training sessions and does not supervise them in real time. The athlete is responsible for training in safe conditions, stopping when needed and giving correct, up-to-date health information.",
        "To the extent the law allows, the coach is not liable for harm caused by the inherent risks of the activity, by incorrect information the athlete gave, or by not following the guidance. Nothing here excludes liability that the law does not allow to be excluded, including, where that is the law, liability for bodily injury.",
        "The athlete agrees to indemnify the coach for any third-party claim or demand arising from use of the service contrary to these terms or to the guidance given.",
        "Nothing here takes away from rights that cannot be waived by law.",
      ],
    },
    {
      heading: "Booking, cancellations and no-shows",
      items: [
        "Calls and meetings are booked through Cal.com.",
        "To cancel or reschedule, give reasonable notice in advance (for example, at least 24 hours before).",
        "Not showing up without notice may count as having used the meeting.",
        "The site takes no online payments. If a service has been paid for, the refund policy will be set in the agreement between the parties.",
      ],
    },
    {
      heading: "Content and intellectual property",
      paragraphs: [
        "The training plans, materials and content provided are the property of the coach and are for your personal use only. They may not be passed on, copied or shared without prior written approval.",
      ],
    },
    {
      heading: "Changes to these terms",
      paragraphs: ["The coach may update these terms from time to time. The updated version will be posted on this page."],
    },
    {
      heading: "Governing law and jurisdiction",
      paragraphs: [
        "These terms and the engagement are governed by the laws of the State of Israel. This does not take away rights, including access to a court, that the law where the athlete lives grants and does not allow to be waived.",
      ],
    },
  ],
  contactHeading: "Contact",
  contactLines: [`Email: ${LEGAL_CONTACT.email}`, `WhatsApp: ${LEGAL_CONTACT.whatsappDisplay}`],
};

// Washington My Health My Data Act, RCW 19.373.020. English only, and nothing
// beyond what the Act requires may be added here.
export const consumerHealthData: LegalDoc = {
  title: "Washington Consumer Health Data Privacy Policy",
  effectiveLabel: "Effective date: November 30, 2026",
  intro:
    "This policy covers consumer health data under Washington's My Health My Data Act (RCW 19.373). It applies to Washington residents and to people whose consumer health data is collected in Washington.",
  sections: [
    {
      heading: "What is collected and why",
      items: [
        "Vital signs and body measurements, such as heart rate, height and weight; training and performance data that can show physical condition; sleep. Used to build, monitor and adjust your training plan.",
        "Injuries, physical limitations, health conditions, surgeries, medications and answers to the PAR-Q+ health screening. Used to check that training is suitable and to adapt it.",
        "Health details you choose to mention in the application form, calls or messages. Used to answer you and check if coaching is a fit.",
        "Conclusions about fitness, fatigue or recovery drawn from the data above. Used to adjust your plan.",
      ],
    },
    {
      heading: "Where it comes from",
      items: [
        "You: forms, calls, messages and workout comments.",
        "Training platforms and devices you connect, such as TrainingPeaks and the watches and sensors linked to it.",
      ],
    },
    {
      heading: "What is shared and with whom",
      paragraphs: ["The categories of data above may be handled by the following providers, only as needed for coaching. Consumer health data is not sold. There are no affiliates."],
      items: [
        "Training platforms: TrainingPeaks.",
        "Messaging and video-call providers, such as WhatsApp.",
        "Email, document and storage providers, such as Google.",
        "AI software providers used to help analyze training data and draft messages.",
        "Authorities, where the law requires it.",
      ],
    },
    {
      heading: "Your rights",
      items: [
        "Confirm whether your consumer health data is collected or shared, and access it.",
        "Receive a list of the third parties it was shared with and a way to contact them online.",
        "Withdraw consent to its collection and sharing.",
        "Have it deleted.",
      ],
    },
    {
      heading: "How to use them",
      paragraphs: [
        "Write to coach@shahardahan.com with the subject \"Health data request\". You will get an answer within 45 days of your request; this may be extended once by 45 days with an explanation. It is free up to twice a year. You may be asked for information to confirm your identity.",
        "If a request is refused, you can appeal by writing to the same address with the subject \"Health data appeal\". You will get a written answer within 45 days.",
      ],
      links: [{ label: "If an appeal is denied, you can complain to the Washington State Attorney General", url: "https://www.atg.wa.gov/file-complaint" }],
    },
  ],
  contactHeading: "Contact",
  contactLines: [`Shahar Dahan: ${LEGAL_CONTACT.email}`],
};
