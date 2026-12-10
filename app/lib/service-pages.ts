// Service pages (one per sport), EN + HE.
// Copy approved by Shahar on 2026-12-01 (projects/website-review/service-pages-draft-2026-12-01.md).
// Rules: no prices, no "certified", EN says "text" (US) while HE says WhatsApp,
// EN credentials use 4Islands Epic while HE uses אפיק ישראל.

import type { Locale } from "../../i18n-config";

export const SERVICE_SLUGS = [
  "triathlon-coaching",
  "mtb-coaching",
  "road-cycling-coaching",
] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export type ServiceCopy = {
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  whoTitle: string;
  who: string[];
  getTitle: string;
  get: string[];
  whyTitle: string;
  why: string;
  athletesTitle: string;
  athletes: string[];
  faqTitle: string;
  faq: { question: string; answer: string }[];
  cta: string;
  otherTitle: string;
  back: string;
};

const EN_COMMON = {
  whoTitle: "Who it's for",
  getTitle: "What you get",
  whyTitle: "Why Shahar",
  athletesTitle: "Athletes",
  faqTitle: "FAQ",
  cta: "Book a free intro call",
  otherTitle: "Other coaching",
  back: "Home",
};

const HE_COMMON = {
  whoTitle: "למי זה מתאים",
  getTitle: "מה מקבלים",
  whyTitle: "למה שחר",
  athletesTitle: "מתאמנים",
  faqTitle: "שאלות נפוצות",
  cta: "שיחת היכרות חינם",
  otherTitle: "עוד אימונים",
  back: "דף הבית",
};

export const SERVICE_PAGES: Record<ServiceSlug, Record<Locale, ServiceCopy>> = {
  "triathlon-coaching": {
    en: {
      ...EN_COMMON,
      navLabel: "Triathlon",
      title: "Triathlon & Ironman Coaching Online | Coach Dahan",
      description:
        "Personal online triathlon coaching, from sprint to Ironman. Personalized TrainingPeaks plans and daily text support from a 7× Ironman finisher.",
      eyebrow: "Triathlon coaching",
      h1: "From your first triathlon to an Ironman finish line",
      intro:
        "A personal online plan for triathletes with Shahar Dahan, an endurance coach and 7-time Ironman finisher. You get a swim, bike and run program in TrainingPeaks, built around your job, family and race calendar, with daily text support and race-week planning. It works from anywhere in the world, whether you're starting from zero or chasing a full Ironman.",
      who: [
        "First-timers who want to finish their first sprint, Olympic or Ironman 70.3 healthy and confident.",
        "Athletes building toward a full Ironman.",
        "Busy adults who need one plan that fits three sports, strength and real life.",
      ],
      get: [
        "A fully personalized program in TrainingPeaks: swim, bike, run, plus strength, mobility and range of motion.",
        "Ongoing analysis of every session: load, performance and recovery.",
        "Adjustments for work, family, travel and injury.",
        "Daily text support.",
        "Race strategy and race-week guidance: pacing, nutrition, taper and A/B scenarios.",
      ],
      why:
        "7 Ironman finishes, including Copenhagen, Frankfurt, Austria, and Israman full and 70.3. I know the fatigue at km 140 and the moment a race plan falls apart between aid stations. Your plan is shaped by what I learned out on course, not just what's in textbooks.",
      athletes: [
        "Itamar Golan, from zero experience to an Ironman 70.3.",
        "Avraham Eaton, training for his first full Ironman around work and studies.",
        "Yanai Dado, first Ironman 70.3, biggest gains in swimming and cycling.",
        "Itamar Roginsky, 19, Ironman 70.3 trainee with no prior triathlon experience.",
      ],
      faq: [
        {
          question: "I've never done a triathlon. Can I start with you?",
          answer:
            "Yes. Most athletes start from zero. The first goal is a solid base, good habits and consistency, then performance.",
        },
        {
          question: "I work full time. Can I train for an Ironman?",
          answer:
            "Yes. The plan is built around your work, family and load, so it's something you can sustain week after week.",
        },
        {
          question: "Do you coach all three sports plus strength?",
          answer:
            "Yes. Swim, bike, run, strength and mobility are planned together in one program in TrainingPeaks.",
        },
        {
          question: "What happens in race week?",
          answer:
            "We plan pacing, nutrition, taper and A/B scenarios, and go over mental cues and race-day decisions together.",
        },
      ],
    },
    he: {
      ...HE_COMMON,
      navLabel: "טריאתלון",
      title: "אימוני טריאתלון ואיש ברזל אונליין | שחר דהן - מאמן סיבולת",
      description:
        "ליווי אישי בטריאתלון, מספרינט ועד איש ברזל. תוכנית אישית ב-TrainingPeaks וליווי יומי בוואטסאפ, ממאמן שסיים 7 תחרויות איש ברזל.",
      eyebrow: "אימון טריאתלון",
      h1: "מהטריאתלון הראשון שלך ועד קו הסיום של איש ברזל",
      intro:
        "תוכנית אישית אונליין לטריאתלטים עם שחר דהן, מאמן סיבולת שסיים 7 תחרויות איש ברזל. מקבלים תוכנית שחייה, רכיבה וריצה ב-TrainingPeaks שנבנית סביב העבודה, המשפחה ולוח התחרויות שלך, עם ליווי יומי בוואטסאפ והכנה מסודרת לשבוע התחרות. אפשר להתאמן מכל מקום בעולם, גם אם מתחילים מאפס וגם בדרך לאיש ברזל מלא.",
      who: [
        "מי שרוצה לסיים את הספרינט, האולימפי או חצי איש הברזל הראשון שלו, בריא ובביטחון.",
        "מי שבונה את הדרך לאיש ברזל מלא.",
        "מי שעובד, מגדל משפחה וצריך תוכנית אחת שמחזיקה שלושה ענפים, חיזוק וחיים.",
      ],
      get: [
        "תוכנית אישית ב-TrainingPeaks: שחייה, רכיבה, ריצה, ובנוסף חיזוק, גמישות וטווח תנועה.",
        "ניתוח שוטף של כל אימון: עומסים, ביצועים והתאוששות.",
        "התאמות לעבודה, למשפחה, לנסיעות ולפציעות.",
        "ליווי יומי בוואטסאפ.",
        "אסטרטגיית תחרות וליווי בשבוע התחרות: פייסינג, תזונה, חידוד ותרחישי A/B.",
      ],
      why:
        "7 תחרויות איש ברזל ביניהן קופנהגן, פרנקפורט, אוסטריה, וישראמן מלא וחצי. אני מכיר את העייפות בקילומטר 140 ואת הרגע שבו תוכנית המרוץ מתפרקת בין תחנות ההזנה. התוכנית שלך נבנית ממה שלמדתי בשטח, לא רק ממה שכתוב בספרים.",
      athletes: [
        "איתמר גולן, מאפס ניסיון ועד חצי איש ברזל.",
        "אברהם איטון, מתאמן לאיש ברזל מלא לצד עבודה ולימודים.",
        "ינאי דדו, החצי הראשון שלו, עם השיפור הגדול ברכיבה ובשחייה.",
        "איתמר רוגינסקי, בן 19, הגיע לטריאתלון בלי ניסיון ומתאמן לחצי איש ברזל.",
      ],
      faq: [
        {
          question: "אף פעם לא עשיתי טריאתלון. אפשר להתחיל איתך?",
          answer:
            "כן. רוב המתאמנים מתחילים מאפס. קודם בונים בסיס, הרגלים והתמדה, ורק אחר כך מדברים על ביצועים.",
        },
        {
          question: "אני עובד במשרה מלאה. אפשר להתכונן לאיש ברזל?",
          answer:
            "כן. התוכנית נבנית סביב העבודה, המשפחה והעומסים שלך, כך שאפשר להתמיד בה שבוע אחרי שבוע.",
        },
        {
          question: "אתה מאמן את שלושת הענפים וגם חיזוק?",
          answer:
            "כן. שחייה, רכיבה, ריצה, חיזוק וגמישות מתוכננים יחד בתוכנית אחת ב-TrainingPeaks.",
        },
        {
          question: "מה קורה בשבוע התחרות?",
          answer:
            "מתכננים יחד פייסינג, תזונה, חידוד ותרחישי A/B, ועוברים על הדגשים המנטליים וקבלת ההחלטות ביום התחרות.",
        },
      ],
    },
  },
  "mtb-coaching": {
    en: {
      ...EN_COMMON,
      navLabel: "MTB",
      title: "MTB Coaching Online for XCO, Marathon & Stage Races | Coach Dahan",
      description:
        "Personal online mountain bike coaching for XCO, marathon and stage races like the ABSA Cape Epic and 4Islands Epic. Personalized TrainingPeaks plans and daily text support.",
      eyebrow: "MTB coaching",
      h1: "Ride stronger and with more confidence, from your first race to an Epic",
      intro:
        "A personal online plan for mountain bikers with Shahar Dahan, an endurance coach who has finished the ABSA Cape Epic and the 4Islands Epic. You get a program in TrainingPeaks that builds the endurance, strength and consistency that long days in the saddle demand, planned around your life, with daily text support and race strategy.",
      who: [
        "Riders preparing for XCO, marathon and stage races.",
        "Competitive riders who want a better base and more confidence on the bike.",
        "Riders who want strength and mobility built into the plan, not added on the side.",
      ],
      get: [
        "A fully personalized TrainingPeaks program, updated continuously.",
        "Endurance, strength, mobility and range of motion in one plan.",
        "Ongoing analysis of load, performance and recovery.",
        "Daily text support.",
        "Race strategy for each stage and race-week guidance.",
      ],
      why:
        "ABSA Cape Epic and 4Islands Epic. I've lived the back-to-back days, the recovery between stages and the race plan that has to change mid-race. That experience goes into your plan.",
      athletes: [
        "Helen Moreh, competitive MTB rider, 53: a better base and more confidence in her abilities.",
        "Alon Menashe, Epic Israel, and an Ironman 70.3 between Epics.",
        "Shlomi Erezoni, coached for two years toward the Epic Israel races.",
        "Luba Berenstein became a competitive cyclist at 46. Training targeted to each race's effort changed her riding completely.",
      ],
      faq: [
        {
          question: "Can you coach me for a stage race like the Cape Epic or 4Islands Epic?",
          answer:
            "Yes. I've raced both, and the plan is built toward your target race and its demands.",
        },
        {
          question: "Do I need to live near you?",
          answer:
            "No. Coaching is fully online through TrainingPeaks and text messages, from anywhere in the world.",
        },
        {
          question: "Is strength training part of the plan?",
          answer:
            "Yes. Strength, mobility and range of motion are built into the program alongside riding.",
        },
        {
          question: "I'm not a racer. Is this for me?",
          answer:
            "Yes. Many riders just want a real training process and more confidence on the bike.",
        },
      ],
    },
    he: {
      ...HE_COMMON,
      navLabel: "רכיבת שטח",
      title: "אימון רכיבת שטח אונליין לתחרויות אפיק ו-XCO | שחר דהן - מאמן סיבולת",
      description:
        "ליווי אישי ברכיבת שטח לתחרויות XCO, מרתון ועד אפיק. תוכנית אישית ב-TrainingPeaks וליווי יומי בוואטסאפ.",
      eyebrow: "אימון רכיבת שטח",
      h1: "לרכוב חזק יותר ובביטחון, מהתחרות הראשונה ועד אפיק",
      intro:
        "תוכנית אישית אונליין לרוכבי שטח עם שחר דהן, מאמן סיבולת שסיים את ABSA Cape Epic וארבע פעמים את אפיק ישראל. מקבלים תוכנית אישית ב-TrainingPeaks שבונה את סיבולת, כוח וההתמדה שימים ארוכים על האוכף דורשים, מותאמת לחיים שלך, עם ליווי יומי בוואטסאפ ואסטרטגיית תחרות.",
      who: [
        "מי שמתכונן לתחרויות XCO, מרתון ועד אפיק.",
        "רוכבים תחרותיים שרוצים בסיס טוב יותר וביטחון על האופניים.",
        "מי שרוצה חיזוק וגמישות כחלק מהתוכנית, לא כתוספת בצד.",
      ],
      get: [
        "תוכנית אישית ב-TrainingPeaks שמתעדכנת באופן שוטף.",
        "סיבולת, חיזוק, גמישות וטווח תנועה בתוכנית אחת.",
        "ניתוח שוטף של עומסים, ביצועים והתאוששות.",
        "ליווי יומי בוואטסאפ.",
        "אסטרטגיה לכל שלב וליווי בשבוע התחרות.",
      ],
      why:
        "ABSA Cape Epic וארבע פעמים אפיק ישראל. עברתי את הימים הרצופים, את ההתאוששות בין שלב לשלב ואת התוכנית שצריך לשנות באמצע המרוץ. הניסיון הזה נכנס לתוכנית שלך.",
      athletes: [
        "הלן מורה, רוכבת שטח תחרותית בת 53: בסיס טוב יותר ויותר ביטחון ביכולות.",
        "אלון מנשה, אפיק ישראל, ובין אפיק לאפיק גם חצי איש ברזל.",
        "שלומי ארזוני, שנתיים של הכנה לתחרויות אפיק ישראל.",
        "לובה ברנשטיין הפכה לרוכבת תחרותית בגיל 46. אימונים שמכוונים לאופי המאמץ בכל תחרות שינו את הרכיבה שלה מהקצה אל הקצה.",
      ],
      faq: [
        {
          question: "אתה מאמן לקראת אפיק ישראל או Cape Epic?",
          answer: "כן. רכבתי בשתיהן, והתוכנית נבנית לקראת התחרות שלך ומה שהיא דורשת.",
        },
        {
          question: "צריך לגור לידך?",
          answer: "לא. הליווי כולו אונליין, דרך TrainingPeaks ווואטסאפ, מכל מקום בעולם.",
        },
        {
          question: "חיזוק הוא חלק מהתוכנית?",
          answer: "כן. חיזוק, גמישות וטווח תנועה נבנים בתוכנית לצד הרכיבה.",
        },
        {
          question: "אני לא מתחרה. זה מתאים לי?",
          answer: "כן. הרבה רוכבים פשוט רוצים תהליך אימון נכון ויותר ביטחון על האופניים.",
        },
      ],
    },
  },
  "road-cycling-coaching": {
    en: {
      ...EN_COMMON,
      navLabel: "Road cycling",
      title: "Road Cycling Coaching Online | Coach Dahan",
      description:
        "Personal online road cycling coaching built around your goals and schedule. Personalized TrainingPeaks plans and daily text support from an endurance coach.",
      eyebrow: "Road cycling coaching",
      h1: "Faster, stronger and smarter on the road",
      intro:
        "A personal online plan for road cyclists with Shahar Dahan, an endurance coach and 7-time Ironman finisher. You get a program in TrainingPeaks that targets the efforts your rides and races demand, planned around your work and family, with ongoing analysis, daily text support and race strategy.",
      who: [
        "Cyclists who want a structured plan instead of riding the same loop at the same effort.",
        "Riders preparing for a race, a sportive or a big ride.",
        "Cyclists starting to compete, at any age.",
      ],
      get: [
        "A fully personalized TrainingPeaks program, synced to your bike computer or watch.",
        "Training targeted to the type of effort each event requires.",
        "Strength, mobility and range of motion in the same plan.",
        "Ongoing analysis of load, performance and recovery.",
        "Daily text support and race strategy.",
      ],
      why:
        "7 Ironman bike legs, including Copenhagen, Frankfurt, Austria, plus four years of full-time coaching. The plan is built from what works out on the road, not a template.",
      athletes: [
        "Luba Berenstein became a competitive cyclist at 46. Training targeted to each race's effort changed her riding completely.",
        "Avi, cyclist: \"I really love the workouts you build. Great ride today!\"",
      ],
      faq: [
        {
          question: "I already ride a lot. Why do I need a coach?",
          answer:
            "Riding more isn't always riding better. A plan targets the efforts your goal demands and balances load and recovery.",
        },
        {
          question: "I'm not young. Is it too late to race?",
          answer: "No. Luba started racing at 46.",
        },
        {
          question: "Does the plan work with my bike computer or watch?",
          answer: "Yes. Workouts are in TrainingPeaks and sync to your device.",
        },
      ],
    },
    he: {
      ...HE_COMMON,
      navLabel: "רכיבת כביש",
      title: "אימון רכיבת כביש אונליין | שחר דהן - מאמן סיבולת",
      description:
        "ליווי אישי ברכיבת כביש שנבנה סביב המטרות והלו\"ז שלך. תוכנית אישית ב-TrainingPeaks וליווי יומי בוואטסאפ ממאמן סיבולת.",
      eyebrow: "אימון רכיבת כביש",
      h1: "לרכוב מהר יותר, חזק יותר ונכון יותר",
      intro:
        "תוכנית אישית אונליין לרוכבי כביש עם שחר דהן, מאמן סיבולת שסיים 7 תחרויות איש ברזל. מקבלים תוכנית ב-TrainingPeaks שמכוונת בדיוק למאמצים שהרכיבות והתחרויות שלך דורשות, מותאמת לעבודה ולמשפחה, עם ניתוח שוטף, ליווי יומי בוואטסאפ ואסטרטגיית תחרות.",
      who: [
        "רוכבים שרוצים תוכנית מסודרת במקום לרכוב את אותו סיבוב באותו קצב.",
        "מי שמתכונן לתחרות, לגראן פונדו או לרכיבה גדולה.",
        "רוכבים שמתחילים להתחרות, בכל גיל.",
      ],
      get: [
        "תוכנית אישית ב-TrainingPeaks, מסונכרנת למחשב הרכיבה או לשעון.",
        "אימונים שמכוונים לסוג המאמץ שכל תחרות דורשת.",
        "חיזוק, גמישות וטווח תנועה באותה תוכנית.",
        "ניתוח שוטף של עומסים, ביצועים והתאוששות.",
        "ליווי יומי בוואטסאפ ואסטרטגיית תחרות.",
      ],
      why:
        "7 קטעי אופניים באיש ברזל ביניהם קופנהגן, פרנקפורט, אוסטריה, וארבע שנים של אימון במשרה מלאה. התוכנית נבנית ממה שעובד על הכביש, לא מתבנית.",
      athletes: [
        "לובה ברנשטיין הפכה לרוכבת תחרותית בגיל 46. אימונים שמכוונים לאופי המאמץ בכל תחרות שינו את הרכיבה שלה מהקצה אל הקצה.",
        "אבי, רוכב: \"אני מאוד אוהב את האימונים שאתה בונה. היה אחלה אימון!\"",
      ],
      faq: [
        {
          question: "אני כבר רוכב הרבה. למה אני צריך מאמן?",
          answer:
            "יותר קילומטרים זה לא תמיד רכיבה טובה יותר. תוכנית מכוונת למאמצים שהמטרה שלך דורשת ומאזנת בין עומס להתאוששות.",
        },
        {
          question: "אני כבר לא צעיר. מאוחר מדי להתחרות?",
          answer: "לא. לובה התחילה להתחרות בגיל 46.",
        },
        {
          question: "התוכנית עובדת עם מחשב הרכיבה או השעון שלי?",
          answer: "כן. האימונים נמצאים ב-TrainingPeaks ומסתנכרנים למכשיר.",
        },
      ],
    },
  },
};

export function isServiceSlug(s: string): s is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(s);
}
