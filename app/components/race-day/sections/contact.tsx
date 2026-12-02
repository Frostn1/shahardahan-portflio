"use client";

import Link from "next/link";
import { T, Dict } from "../theme";
import { useSite } from "../context";
import { Arrow } from "../atoms";

export function Contact({ dict }: { dict: Dict }) {
  const { lang } = useSite();
  const c = dict.contact;
  return (
    <section
      id="contact"
      style={{ background: T.accent, color: "#fff" }}
      className="rd-pad-y"
    >
      <div
        className="rd-grid-2"
        style={{
          gridTemplateColumns: "1.4fr 1fr",
          gap: 80,
          alignItems: "center",
        }}
      >
        <div>
          {c.eyebrow && (
            <span
              style={{
                fontFamily: T.mono,
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#fff",
              }}
            >
              {c.eyebrow}
            </span>
          )}
          <h2
            className="rd-display rd-display-xl"
            style={{
              fontFamily: T.display,
              fontSize: 116,
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              marginTop: 24,
              marginBottom: 0,
              fontWeight: 400,
              color: "#fff",
            }}
          >
            {c.h_1} <br />
            <span style={{ fontStyle: "italic", fontFamily: T.font, fontWeight: 700 }}>
              {c.h_accent}
            </span>
          </h2>
          <div style={{ display: "flex", gap: 16, marginTop: 40, flexWrap: "wrap" }}>
            <Link
              href={`/${lang}/apply?src=site`}
              className="rd-btn"
              style={{
                background: "#0a0a0a",
                color: "#fff",
                border: "none",
                padding: "20px 26px",
                fontFamily: T.mono,
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                textDecoration: "none",
              }}
            >
              {c.ctaPrimary} <Arrow size={14} color="#fff" />
            </Link>
            <a
              href={
                // US (English): text message to the US number. Israel (Hebrew): WhatsApp.
                lang === "en"
                  ? `sms:${c.values.phone.replace(/[^0-9+]/g, "")}`
                  : `https://wa.me/${c.values.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(c.whatsappText)}`
              }
              target="_blank"
              rel="noreferrer"
              className="rd-btn"
              style={{
                border: "1.5px solid #fff",
                padding: "20px 26px",
                fontFamily: T.mono,
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#fff",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              {c.ctaWhatsapp}
            </a>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {(
            [
              ["email", c.values.email, `mailto:${c.values.email}`],
              [
                "phone",
                lang === "en" ? c.values.phone : c.values.phoneIl,
                `tel:${(lang === "en" ? c.values.phone : c.values.phoneIl).replace(/[^0-9+]/g, "")}`,
              ],
              ["instagram", c.values.instagram, c.values.instagram_url],
              ["location", c.values.location, null],
            ] as const
          ).map(([key, v, href]) => {
            const labelEl = (
              <div
                style={{
                  fontFamily: T.mono,
                  fontSize: 10,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  opacity: 0.65,
                  color: "#fff",
                }}
              >
                {c.labels[key]}
              </div>
            );
            const valueEl = (
              <div
                className="rd-display"
                style={{
                  fontFamily: T.display,
                  fontSize: 22,
                  marginTop: 6,
                  color: "#fff",
                }}
              >
                {/* Force LTR so the leading "+" stays on the left in RTL. */}
                {key === "phone" ? <span dir="ltr">{v}</span> : v}
              </div>
            );
            const wrapperStyle: React.CSSProperties = {
              borderTop: "1px solid rgba(255,255,255,0.3)",
              paddingTop: 14,
              display: "block",
              color: "#fff",
              textDecoration: "none",
            };
            return href ? (
              <a
                key={key}
                href={href}
                target={key === "instagram" ? "_blank" : undefined}
                rel={key === "instagram" ? "noreferrer" : undefined}
                style={wrapperStyle}
              >
                {labelEl}
                {valueEl}
              </a>
            ) : (
              <div key={key} style={wrapperStyle}>
                {labelEl}
                {valueEl}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
