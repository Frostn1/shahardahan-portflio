"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Locale } from "../../../i18n-config";
import { T } from "../race-day/theme";

// Cal.com event-type slugs per locale.
// The event-type *title* (e.g. "שיחת הכרות" / "Discovery Call") is set inside
// Cal.com admin per event type — to show an English title, the matching event
// type must exist in Cal.com with an English title.
// Replace the EN slug when an English event type is created in Cal.com admin.
const CAL_LINK: Record<Locale, string> = {
  he: "shahar-dahan-kmepms/30min",
  en: "shahar-dahan-kmepms/30min",
};

export function BookPage({ lang, dict }: { lang: Locale; dict: any }) {
  const en = lang === "en";
  const searchParams = useSearchParams();

  // Set by the application form. Read before the calendar mounts, because the
  // Cal embed takes its prefill only once.
  const [stored, setStored] = useState<Record<string, string> | null>(null);
  useEffect(() => {
    let saved: Record<string, string> = {};
    try {
      saved = JSON.parse(sessionStorage.getItem("book-prefill") ?? "{}");
    } catch {}
    setStored(saved);
  }, []);

  const prefill = useMemo(() => {
    const out: Record<string, string> = {};
    const name = searchParams.get("name") ?? stored?.name;
    const email = searchParams.get("email") ?? stored?.email;
    const phone = searchParams.get("phone") ?? stored?.phone;
    const plan = searchParams.get("plan");
    if (name) out.name = name;
    if (email) out.email = email;
    if (phone) {
      // Cal.com phone field slugs vary by event-type config — set all three.
      out.phone = phone;
      out.smsReminderNumber = phone;
      out.attendeePhoneNumber = phone;
    }
    if (plan) out.notes = plan;
    return out;
  }, [searchParams, stored]);

  useEffect(() => {
    document.body.dir = lang === "he" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    (async () => {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
        // Forces Cal.com UI strings (buttons, labels) to the site's locale
        // Note: the event-type *title* itself ("שיחת הכרות") is configured in
        // Cal.com admin and is a fixed string — it won't translate automatically.
        // To get an English title, either rename it in Cal.com or create a
        // second event type with an English title and point `calLink` to it.
        // @ts-expect-error Cal.com supports `language` even though the type def omits it
        language: lang === "he" ? "he" : "en",
      });
    })();
  }, [lang]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: T.bg,
        color: T.ink,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <header
        style={{
          padding: "20px clamp(18px, 5vw, 56px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${T.line}`,
        }}
      >
        <Link
          href={`/${lang}`}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            textDecoration: "none",
          }}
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
              style={{
                fontFamily: T.display,
                fontSize: 18,
                color: T.ink,
                letterSpacing: "0.02em",
              }}
            >
              {dict.navbar.title}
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
              {dict.navbar.subtitle}
            </span>
          </div>
        </Link>
        <Link
          href={`/${lang}`}
          className="rd-link"
          style={{
            fontFamily: T.mono,
            fontSize: 12,
            color: T.ink,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          ← {en ? "Back" : "חזרה"}
        </Link>
      </header>

      <section
        style={{
          padding: "clamp(40px, 8vw, 56px) clamp(18px, 5vw, 56px) 24px",
          textAlign: "center",
        }}
      >
        <span
          className="rd-mono"
          style={{
            fontFamily: T.mono,
            fontSize: 11,
            color: T.accent,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          ↳ {dict.main.modal.eyebrow}
        </span>
        <h1
          className="rd-display"
          style={{
            fontFamily: T.display,
            fontSize: "clamp(34px, 8vw, 64px)",
            lineHeight: 0.95,
            letterSpacing: "-0.01em",
            margin: "16px 0 0",
            fontWeight: 400,
          }}
        >
          {dict.main.modal.h}
        </h1>
      </section>

      <div
        style={{
          flex: 1,
          padding: "0 clamp(8px, 3vw, 24px) 56px",
          minHeight: 700,
        }}
      >
        {stored && (
          <Cal
            namespace="30min"
            calLink={CAL_LINK[lang]}
            style={{ width: "100%", height: "100%", minHeight: 700, overflow: "scroll" }}
            config={{ layout: "month_view", ...prefill }}
          />
        )}
      </div>
    </div>
  );
}
