# Legal pages — implementation notes

Draft legal pages for the Shahar Dahan coaching site. **These are drafts, not legal advice.** Each page shows a Hebrew "טיוטה לבדיקה משפטית — אינו ייעוץ משפטי" banner at the top.

## What was created

| Page | Route | Source of content | One-liner |
|------|-------|-------------------|-----------|
| Privacy policy (מדיניות פרטיות) | `/he/privacy-policy`, `/en/privacy-policy` | `app/lib/legal-content.ts` → `privacyPolicy` | What's collected (WhatsApp, Cal.com, TrainingPeaks), third-party processors with links, Israeli privacy-law rights. |
| Coaching terms & disclaimer (תקנון ואחריות) | `/he/terms`, `/en/terms` | `app/lib/legal-content.ts` → `coachingTerms` | Service ≠ medical care; strong medical disclaimer; assumption of risk; liability/indemnity; cancellation; Israeli law. |
| Accessibility statement (הצהרת נגישות) | `/he/accessibility`, `/en/accessibility` | `app/locales/he.json` / `en.json` → `main.accessibility.content` | **Updated existing page** (see below). |

Supporting files:
- `app/components/legal/legal-document.tsx` — shared RTL renderer (forces `dir="rtl"` + Heebo).
- `app/components/race-day/sections/footer.tsx` — added footer links to all three pages.
- Footer labels added: `footer.privacy`, `footer.terms` in both `he.json` and `en.json` (`footer.accessibility` already existed).

## How this matches `/accessibility` (and the one deviation)

The pages are App Router **server components** with `params: Promise<{ lang }>`, same file structure (`app/[lang]/<route>/page.tsx`), and RTL/Heebo typography from `app/[lang]/layout.tsx` — identical to `/accessibility`.

**Deviation (intentional):** `/accessibility` reads its short text from the locale dictionary. The privacy/terms text is long, multi-section, and **Hebrew-only on both locales**, so it lives in one TypeScript module (`app/lib/legal-content.ts`) instead of being duplicated across `en.json` + `he.json`. Editing the legal copy = edit that one file. If you later want English versions of privacy/terms, we can split per-locale.

## Accessibility statement — what was already fine vs. changed

- **Already fine:** stated WCAG 2.1 level AA conformance, in both `he` and `en`.
- **Changed/added:** reference to **Israeli Standard IS 5568** and the **Equal Rights for Persons with Disabilities Law, 5758-1998** and its regulations; and a **working way to report issues** (email `coach@shahardahan.com` + WhatsApp `+972 52-521-6872`). The page component was **not** overwritten — only `main.accessibility.content` in both locale files.
- Note: the report contact is plain text in the statement (the existing page renders `content` as a single paragraph). It can be turned into a clickable `mailto:` later if you want.

## Placeholders (fill before publishing)

| Placeholder | Where | Status |
|-------------|-------|--------|
| `{{EFFECTIVE_DATE}}` | `EFFECTIVE_DATE` in `app/lib/legal-content.ts` | **Left as placeholder** — set a real date; it renders literally as "בתוקף מתאריך: {{EFFECTIVE_DATE}}". |
| `{{CONTACT_EMAIL}}` | privacy/terms contact + accessibility | **Resolved to `coach@shahardahan.com`** (the address already in the site). [VERIFY] it's the right inbox for legal/privacy requests. |

Contact used throughout (from the site's `contact.values`): email `coach@shahardahan.com`, WhatsApp `+972 52-521-6872`.

## ⚠️ Lawyer review — priority

**The medical disclaimer + assumption-of-risk + limitation-of-liability/indemnification in the Coaching Terms (`coachingTerms`) is the most important thing to have a lawyer review.** It's what protects Shahar from injury claims — and that risk is materially higher because he markets **post-injury / post-surgery rehab** coaching. Get the "בריאות והתייעצות רפואית", "הצהרת מודעות לסיכון", and "הגבלת אחריות ושיפוי" sections reviewed before relying on them.

## Context flags (as found in the repo — please confirm)

- **Booking: the site uses Cal.com, NOT Calendly** (`@calcom/embed-react`, calLink `shahar-dahan-kmepms/30min`). The privacy policy and terms name **Cal.com**. If you actually use Calendly somewhere, tell me and I'll swap it.
- **Online payment: none found** (no Stripe/PayPal/Israeli processor in the repo; the intro call is free). Both docs are written assuming **no payment is taken through the site**. [VERIFY] — if you do collect payment (even via Cal.com), name the processor and I'll add it + a refund policy.
- **Analytics: none found.** No analytics/cookies/consent libraries in the code.

## [VERIFY] items (all uncertain points are marked `// [VERIFY]` in `app/lib/legal-content.ts`)

1. **Effective date** — set a real `{{EFFECTIVE_DATE}}`.
2. **Contact email** — confirm `coach@shahardahan.com` is correct for privacy/legal requests.
3. **No online payment** — confirm; if false, name the payment processor and add a refund policy.
4. **Hosting/logs** — confirm Cloudflare is the host and whether it retains server/access logs (e.g. IP) and for how long.
5. **Processor privacy-policy URLs** — verify the current URLs for **TrainingPeaks**, **ImageKit**, and **Cloudflare** (WhatsApp + Cal.com links are stable but worth a glance).
6. **Israeli Protection of Privacy Law (5741-1981)** — confirm the rights wording with a lawyer (no section numbers were invented).
7. **Privacy Protection Authority (PPA)** — confirm the correct body/channel for complaints.
8. **Data retention period** — define an actual retention policy.
9. **Cancellation window (assumed 24h), no-show, refund** — confirm the real policy.
10. **Limitation of liability / indemnification scope** — lawyer (see priority note above).
11. **Governing law venue** — confirm which Israeli courts.
12. **Accessibility** — confirm IS 5568 applicability + that the site genuinely meets WCAG 2.1 AA (consider a real audit; the statement is self-declared), and the exact regulation reference (תקנות התשע"ג–2013).
13. **English versions** — privacy/terms currently render **Hebrew on both `/he` and `/en`**. Confirm that's acceptable, or request English translations.

## No fabricated values

No statute section numbers, fines, or dates were invented. Cited laws (Protection of Privacy Law 5741-1981; Equal Rights for Persons with Disabilities Law 5758-1998; IS 5568) are real and named generally; specifics are flagged `[VERIFY]`.
