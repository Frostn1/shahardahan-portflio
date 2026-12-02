import Link from "next/link";
import type { Locale } from "../../../i18n-config";
import { T } from "../race-day/theme";
import {
  SERVICE_PAGES,
  SERVICE_SLUGS,
  type ServiceSlug,
} from "../../lib/service-pages";

// One page per sport (triathlon / MTB / road). Server-rendered so every word
// is in the HTML for search engines and AI crawlers. Copy lives in
// app/lib/service-pages.ts.

const PAD_X = "clamp(18px, 5vw, 56px)";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="rd-display"
      style={{
        fontFamily: T.display,
        fontSize: "clamp(26px, 4vw, 40px)",
        lineHeight: 1,
        fontWeight: 400,
        margin: "0 0 24px",
        color: T.ink,
      }}
    >
      {children}
    </h2>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {items.map((item, i) => (
        <li
          key={i}
          style={{
            display: "flex",
            gap: 14,
            alignItems: "flex-start",
            padding: "14px 0",
            borderTop: `1px solid ${T.lineSoft}`,
            fontSize: 18,
            lineHeight: 1.55,
            color: T.dim2,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: T.accent,
              marginTop: 10,
              flexShrink: 0,
            }}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CtaLink({ lang, label }: { lang: Locale; label: string }) {
  return (
    <Link
      href={`/${lang}/book`}
      className="rd-btn"
      style={{
        background: T.accent,
        color: "#fff",
        padding: "16px 22px",
        fontFamily: T.mono,
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      {label} <span aria-hidden="true">{lang === "he" ? "←" : "→"}</span>
    </Link>
  );
}

export function ServicePage({
  lang,
  slug,
  siteTitle,
  siteSubtitle,
}: {
  lang: Locale;
  slug: ServiceSlug;
  siteTitle: string;
  siteSubtitle: string;
}) {
  const c = SERVICE_PAGES[slug][lang];
  const otherLang: Locale = lang === "he" ? "en" : "he";
  const others = SERVICE_SLUGS.filter((s) => s !== slug);
  const fontFamily =
    lang === "he"
      ? "var(--font-heebo), system-ui, sans-serif"
      : T.font;

  const section: React.CSSProperties = {
    padding: `clamp(40px, 7vw, 72px) ${PAD_X}`,
    borderBottom: `1px solid ${T.line}`,
  };
  const inner: React.CSSProperties = { maxWidth: 880, margin: "0 auto" };

  return (
    <div
      dir={lang === "he" ? "rtl" : "ltr"}
      lang={lang}
      style={{ minHeight: "100vh", background: T.bg, color: T.ink, fontFamily }}
    >
      <header
        style={{
          padding: `20px ${PAD_X}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          borderBottom: `1px solid ${T.line}`,
          position: "sticky",
          top: 0,
          background: "rgba(10,10,10,0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          zIndex: 50,
        }}
      >
        <Link
          href={`/${lang}`}
          style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none" }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              background: T.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: T.display,
              color: "#fff",
              fontSize: 17,
            }}
          >
            SD
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span
              className="rd-display"
              style={{ fontFamily: T.display, fontSize: 18, color: T.ink, whiteSpace: "nowrap" }}
            >
              {siteTitle}
            </span>
            <span
              className="rd-mono"
              style={{
                fontFamily: T.mono,
                fontSize: 11,
                color: T.dim,
                marginTop: 5,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              {siteSubtitle}
            </span>
          </div>
        </Link>
        <Link
          href={`/${otherLang}/${slug}`}
          hrefLang={otherLang}
          className="rd-btn"
          style={{
            border: `1px solid ${T.line}`,
            padding: "6px 12px",
            fontFamily: T.mono,
            fontSize: 11,
            letterSpacing: "0.12em",
            color: T.ink,
            textDecoration: "none",
          }}
        >
          <span style={{ color: lang === "en" ? T.ink : T.dim }}>EN</span>
          <span style={{ color: T.dim }}> · </span>
          <span style={{ color: lang === "he" ? T.ink : T.dim }}>HE</span>
        </Link>
      </header>

      <main>
        {/* Hero + direct answer (the paragraph search and AI tools quote) */}
        <section style={section}>
          <div style={inner}>
            <span
              className="rd-mono"
              style={{
                fontFamily: T.mono,
                fontSize: 12,
                color: T.accent,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {c.eyebrow}
            </span>
            <h1
              className="rd-display"
              style={{
                fontFamily: lang === "he" ? fontFamily : T.display,
                fontWeight: lang === "he" ? 900 : 400,
                fontSize: "clamp(36px, 7vw, 72px)",
                lineHeight: 1,
                letterSpacing: "-0.01em",
                margin: "18px 0 28px",
              }}
            >
              {c.h1}
            </h1>
            <p style={{ fontSize: 20, lineHeight: 1.6, color: T.dim2, margin: "0 0 32px" }}>
              {c.intro}
            </p>
            <CtaLink lang={lang} label={c.cta} />
          </div>
        </section>

        <section style={section}>
          <div style={inner}>
            <SectionTitle>{c.whoTitle}</SectionTitle>
            <Bullets items={c.who} />
          </div>
        </section>

        <section style={section}>
          <div style={inner}>
            <SectionTitle>{c.getTitle}</SectionTitle>
            <Bullets items={c.get} />
          </div>
        </section>

        <section style={section}>
          <div style={inner}>
            <SectionTitle>{c.whyTitle}</SectionTitle>
            <p style={{ fontSize: 19, lineHeight: 1.65, color: T.dim2, margin: 0 }}>{c.why}</p>
          </div>
        </section>

        <section style={section}>
          <div style={inner}>
            <SectionTitle>{c.athletesTitle}</SectionTitle>
            <Bullets items={c.athletes} />
          </div>
        </section>

        {/* FAQ is fully open (no accordion) so it matches the FAQPage schema */}
        <section style={section}>
          <div style={inner}>
            <SectionTitle>{c.faqTitle}</SectionTitle>
            {c.faq.map((f, i) => (
              <div key={i} style={{ padding: "18px 0", borderTop: `1px solid ${T.lineSoft}` }}>
                <h3 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 8px", color: T.ink }}>
                  {f.question}
                </h3>
                <p style={{ fontSize: 18, lineHeight: 1.6, color: T.dim2, margin: 0 }}>
                  {f.answer}
                </p>
              </div>
            ))}
            <div style={{ marginTop: 36 }}>
              <CtaLink lang={lang} label={c.cta} />
            </div>
          </div>
        </section>

        <section style={{ ...section, borderBottom: "none" }}>
          <div style={inner}>
            <span
              className="rd-mono"
              style={{
                fontFamily: T.mono,
                fontSize: 12,
                color: T.dim,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {c.otherTitle}
            </span>
            <nav style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 16 }}>
              {others.map((s) => (
                <Link
                  key={s}
                  href={`/${lang}/${s}`}
                  className="rd-link"
                  style={{ color: T.ink, textDecoration: "none", fontSize: 18, fontWeight: 600 }}
                >
                  {SERVICE_PAGES[s][lang].eyebrow}
                </Link>
              ))}
              <Link
                href={`/${lang}`}
                className="rd-link"
                style={{ color: T.dim2, textDecoration: "none", fontSize: 18 }}
              >
                {c.back}
              </Link>
            </nav>
          </div>
        </section>
      </main>
    </div>
  );
}
