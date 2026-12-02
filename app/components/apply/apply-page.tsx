"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "../../../i18n-config";
import { Answers, COPY, Field, FIELDS, invalidFields, isMinor, MAX_TEXT } from "../../lib/application-form";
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

export function ApplyPage({ lang, dict }: { lang: Locale; dict: any }) {
  const c = COPY[lang];
  const src = useSearchParams().get("src") ?? "";
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>({});
  const [consent, setConsent] = useState(false);
  const [parentOk, setParentOk] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [company, setCompany] = useState("");
  const [bad, setBad] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "fit" | "later">("idle");

  const minor = isMinor(answers);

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
    const errors = [...invalidFields(answers), ...(minor && !parentOk ? ["parentOk"] : []), ...(consent ? [] : ["consent"])];
    setBad(errors);
    if (errors.length) {
      document.getElementById(`f-${errors[0]}`)?.scrollIntoView({ block: "center" });
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, consent, parentOk, marketing: marketing && !minor, lang, src, company }),
      });
      const out = (await res.json()) as { ok?: boolean };
      if (!res.ok || !out.ok) throw new Error("failed");
      setStatus(answers.invest === "notyet" ? "later" : "fit");
      window.scrollTo(0, 0);
    } catch {
      setStatus("failed");
    }
  };

  // Prefill the calendar through sessionStorage, so contact details stay out of
  // the URL (and out of analytics).
  const book = () => {
    try {
      sessionStorage.setItem(
        "book-prefill",
        JSON.stringify({ name: answers.name, email: answers.email, phone: answers.phone }),
      );
    } catch {}
    router.push(`/${lang}/book`);
  };

  const done = status === "fit" || status === "later";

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
        {done ? (
          <div role="status">
            <h1 className="rd-display" style={h1}>{status === "fit" ? c.fitH : c.laterH}</h1>
            <p style={lead}>{status === "fit" ? (minor ? c.minorFitP : c.fitP) : c.laterP}</p>
            {status === "fit" ? (
              <button type="button" className="rd-btn" style={btn} onClick={book}>{c.fitCta}</button>
            ) : (
              <a className="rd-btn" style={btn} href={`/guides/fueling-guide-${lang}.pdf`} target="_blank" rel="noopener">{c.laterCta}</a>
            )}
          </div>
        ) : (
          <>
            <h1 className="rd-display" style={h1}>{c.h}</h1>
            <p style={lead}>{c.intro}</p>
            <form onSubmit={submit} noValidate>
              {FIELDS.filter((f) => minor || !f.minorOnly).map((f) => (
                <FieldRow key={f.id} f={f} lang={lang} value={answers[f.id]} bad={bad.includes(f.id)} onChange={(v) => set(f.id, v)} />
              ))}

              <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>
                <input tabIndex={-1} autoComplete="off" name="company" value={company} onChange={(e) => setCompany(e.target.value)} />
              </div>

              <div id="f-consent" style={{ marginTop: 36 }}>
                <p style={{ color: T.dim2, fontSize: 14, lineHeight: 1.6, margin: "0 0 14px" }}>{c.notice}</p>
                {minor && (
                  <label id="f-parentOk" className="rd-choice" data-bad={bad.includes("parentOk")}>
                    <input type="checkbox" checked={parentOk} onChange={(e) => { setParentOk(e.target.checked); setBad((b) => b.filter((x) => x !== "parentOk")); }} />
                    <span>{c.parentOk} <span style={{ color: T.accent }}>*</span></span>
                  </label>
                )}
                <label className="rd-choice" data-bad={bad.includes("consent")}>
                  <input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setBad((b) => b.filter((x) => x !== "consent")); }} />
                  <span>{c.consent} <span style={{ color: T.accent }}>*</span></span>
                </label>
                <a href={`/${lang}/privacy-policy`} target="_blank" rel="noopener" style={{ color: T.dim2, fontSize: 14, textDecoration: "underline" }}>{c.privacy}</a>
                {!minor && (
                  <label className="rd-choice" style={{ marginTop: 10 }}>
                    <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
                    <span>{c.marketing}</span>
                  </label>
                )}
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

export function FieldRow({ f, lang, value, bad, onChange }: {
  f: Field;
  lang: Locale;
  value: string | string[] | undefined;
  bad: boolean;
  onChange: (v: string | string[]) => void;
}) {
  const label = (
    <>
      {f.label[lang]}
      {f.required && <span style={{ color: T.accent }}> *</span>}
      {f.type === "multi" && <span style={{ color: T.dim, fontSize: 14 }}> ({COPY[lang].multi})</span>}
    </>
  );
  const labelStyle: React.CSSProperties = { display: "block", fontSize: 17, marginBottom: 8, color: bad ? T.accent : T.ink, padding: 0 };

  if (f.options) {
    const list = Array.isArray(value) ? value : value ? [value] : [];
    return (
      <fieldset id={`f-${f.id}`} style={{ border: 0, padding: 0, margin: "32px 0 0" }}>
        <legend style={labelStyle}>{label}</legend>
        {f.options.map((op) => (
          <label key={op.id} className="rd-choice" data-bad={bad}>
            <input
              type={f.type === "multi" ? "checkbox" : "radio"}
              name={f.id}
              checked={list.includes(op.id)}
              onChange={() =>
                onChange(f.type === "single" ? op.id : list.includes(op.id) ? list.filter((x) => x !== op.id) : [...list, op.id])
              }
            />
            <span>{op.label[lang]}</span>
          </label>
        ))}
      </fieldset>
    );
  }

  const ltr = f.type === "email" || f.type === "tel";
  const common = {
    id: `i-${f.id}`,
    className: "rd-input",
    value: (value as string) ?? "",
    maxLength: MAX_TEXT,
    "aria-invalid": bad,
    "aria-required": f.required,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    style: { fontSize: 16, ...(bad ? { borderColor: T.accent } : {}), ...(ltr && lang === "he" ? { direction: "ltr" as const, textAlign: "right" as const } : {}) },
  };
  return (
    <div id={`f-${f.id}`} style={{ marginTop: 28 }}>
      <label htmlFor={common.id} style={labelStyle}>{label}</label>
      {f.type === "textarea" ? (
        <textarea {...common} rows={3} />
      ) : (
        <input {...common} type={f.type === "number" ? "text" : f.type} inputMode={f.type === "number" ? "numeric" : undefined} autoComplete={f.autoComplete} />
      )}
    </div>
  );
}
