// JSON-LD structured data for SEO / Google rich results.
//
// siteIdentityLd() — a Person + ProfessionalService graph describing the coach
// and the coaching business; rendered site-wide in the root layout. Helps
// Google build a knowledge/brand panel and understand who/what the site is.
//
// faqPageLd() — builds an FAQPage from localized FAQ content; rendered only on
// the homepage where the FAQ is actually visible (structured data must match
// on-page content). Note: Google now limits FAQ *rich results* to authoritative
// gov/health sites, but the markup is still valid and aids understanding.

const baseUrl = "https://shahardahan.com";
// Every public profile, so search engines and AI assistants can tie them to
// one entity (the coach + the business).
const profiles = [
  "https://instagram.com/coachdahan_",
  "https://instagram.com/coach_dahan",
  "https://www.facebook.com/CoachDahan",
  "https://www.linkedin.com/in/coachdahan",
  "https://www.youtube.com/@coachdahan",
  "https://www.tiktok.com/@coachdahan",
];

export function siteIdentityLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${baseUrl}/#shahar`,
        name: "Shahar Dahan",
        jobTitle: "Endurance Coach",
        url: baseUrl,
        image: `${baseUrl}/shahar-copenhagen-bike.jpg`,
        description:
          "Certified endurance coach for triathlon, road cycling and mountain biking — seven-time Ironman, ABSA Cape Epic and 4Islands Epic finisher.",
        sameAs: profiles,
        knowsAbout: [
          "Triathlon",
          "Road cycling",
          "Mountain biking",
          "Ironman",
          "Endurance training",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${baseUrl}/#service`,
        name: "Shahar Dahan — Endurance Coaching",
        url: baseUrl,
        image: `${baseUrl}/opengraph-image`,
        description:
          "1:1 online endurance coaching for triathlon, road cycling and mountain biking, built around your goals.",
        areaServed: "Worldwide",
        serviceType: "Endurance coaching",
        provider: { "@id": `${baseUrl}/#shahar` },
        founder: { "@id": `${baseUrl}/#shahar` },
        email: "coach@shahardahan.com",
        telephone: "+972525216872",
        sameAs: profiles,
      },
    ],
  };
}

export function faqPageLd(questions: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
}
