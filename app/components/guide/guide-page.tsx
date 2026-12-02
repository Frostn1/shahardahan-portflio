"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "../../../i18n-config";
import { Answers, COPY, MAX_TEXT } from "../../lib/application-form";
import { GUIDE_COPY, GUIDE_FIELDS, GUIDES, guideId, invalidGuideFields } from "../../lib/guide-form";
import { FieldRow } from "../apply/apply-page";
import { T } from "../race-day/theme";

const WHATSAPP = "https://wa.me/972525216872";
const SMS = "sms:+12069107427";
const btn: React.CSSProperties = {
  background: T.accent,
  color: "#fff",
  border: "none",
  padding: "16px 28px",
  fontSize: 16,
  fontWeight: 600,
  textDecoration: "none",
  display: "inline-block",
};

export function GuidePage({ lang, dict }: { lang: Locale; dict: any }) {
  const c = { ...COPY[lang], ...GUIDE_COPY[lang] };
  const params = useSearchParams();
  const guide = guideId(params.get("g"));
  const src = params.get("src") ?? "";
  const g = GUIDES[guide];
  const [answers, setAnswers] = useState<Answers>({});
  const [consent, setConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [company, setCompany] = useState("");
  const [bad, setBad] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "done">("idle");

  useEffect(() => {
    document.body.dir = lang === "he" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  const set = (id: string, v: string | string[]) => {
    setAnswers((a) => ({ ...a, [id]: v }));
    setBad((b) => b.filter((x) => x !== id));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const errors = [...invalidGuideFields(answers), ...(consent ? [] : ["consent"])];
    setBad(errors);
    if (errors.length) {
      document.getElementById(`f-${errors[0]}`)?.scrollIntoView({ block: "center" });
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, consent, marketing, lang, guide, src, company }),
      });
      const out = (await res.json()) as { ok?: boolean };
      if (!res.ok || !out.ok) throw new Error("failed");
      setStatus("done");
      window.scrollTo(0, 0);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: T.ink }}>
      <header
        style={{
          padding: "20px clamp(18px, 5vw, 56px)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `1px solid ${T.line}`,
        }}
      >
        <Link href={`/${lang}`} style={{ display: "flex", alignItems: "center", gap: 14, color: T.ink, textDecoration: "none" }}>
          <span style={{ width: 36, height: 36, background: T.accent, color: "#fff", display: "grid", placeItems: "center", fontFamily: T.display }}>
            SD
          </span>
          <span className="rd-display" style={{ fontFamily: T.display, fontSize: 18 }}>{dict.navbar.title}</span>
        </Link>
        <Link href={`/${lang}`} style={{ color: T.ink, textDecoration: "none", fontSize: 14 }}>{c.back}</Link>
      </header>

      <main style={{ maxWidth: 680, margin: "0 auto", padding: "clamp(36px, 7vw, 64px) 18px 80px" }}>
        {status === "done" ? (
          <div role="status">
            <h1 className="rd-display" style={h1}>{c.doneH}</h1>
            <p style={lead}>
              {c.doneP}{" "}
              <a href={lang === "he" ? WHATSAPP : SMS} style={{ textDecoration: "underline", color: T.ink }}>
                {lang === "he" ? "052-521-6872" : "206-910-7427"}
              </a>
            </p>
            <a className="rd-btn" style={btn} href={`/guides/${g.file}-${lang}.pdf`} target="_blank" rel="noopener">{c.doneCta}</a>
            <p style={{ ...lead, marginTop: 48 }}>{c.applyP}</p>
            <Link href={`/${lang}/apply?src=guide-${guide}`} style={{ color: T.ink, textDecoration: "underline", fontSize: 16 }}>{c.applyCta}</Link>
          </div>
        ) : (
          <>
            <h1 className="rd-display" style={h1}>{g[lang]}</h1>
            <p style={lead}>{c.intro}</p>
            <form onSubmit={submit} noValidate>
              {GUIDE_FIELDS.map((f) => (
                <FieldRow key={f.id} f={f} lang={lang} value={answers[f.id]} bad={bad.includes(f.id)} onChange={(v) => set(f.id, v)} />
              ))}

              <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>
                <input tabIndex={-1} autoComplete="off" name="company" maxLength={MAX_TEXT} value={company} onChange={(e) => setCompany(e.target.value)} />
              </div>

              <div id="f-consent" style={{ marginTop: 36 }}>
                <p style={{ color: T.dim2, fontSize: 14, lineHeight: 1.6, margin: "0 0 14px" }}>{c.notice}</p>
                <label className="rd-choice" data-bad={bad.includes("consent")}>
                  <input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setBad((b) => b.filter((x) => x !== "consent")); }} />
                  <span>{c.consent} <span style={{ color: T.accent }}>*</span></span>
                </label>
                <a href={`/${lang}/privacy-policy`} target="_blank" rel="noopener" style={{ color: T.dim2, fontSize: 14, textDecoration: "underline" }}>{c.privacy}</a>
                <label className="rd-choice" style={{ marginTop: 10 }}>
                  <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
                  <span>{c.marketing}</span>
                </label>
              </div>

              <div role="alert" style={{ color: T.accent, marginTop: 20, minHeight: 24 }}>
                {bad.length > 0 && c.invalid}
                {status === "failed" && bad.length === 0 && (
                  <>{c.failed} <a href={lang === "he" ? WHATSAPP : SMS} style={{ textDecoration: "underline" }}>{lang === "he" ? "WhatsApp" : "+1 206-910-7427"}</a></>
                )}
              </div>
              <button type="submit" className="rd-btn" style={{ ...btn, marginTop: 12, width: "100%" }} disabled={status === "sending"}>
                {status === "sending" ? c.sending : c.submit}
              </button>
            </form>
          </>
        )}
      </main>
    </div>
  );
}

const h1: React.CSSProperties = { fontFamily: T.display, fontSize: "clamp(34px, 8vw, 56px)", lineHeight: 1.02, margin: 0, fontWeight: 400 };
const lead: React.CSSProperties = { color: T.dim2, fontSize: 18, lineHeight: 1.5, margin: "18px 0 28px" };
