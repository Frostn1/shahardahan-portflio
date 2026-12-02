"use client";

import { T, Dict } from "../theme";
import { useSite } from "../context";
import { Arrow, Eyebrow } from "../atoms";
import Link from "next/link";
import { SERVICE_PAGES, SERVICE_SLUGS } from "../../../lib/service-pages";

export function Packages({ dict }: { dict: Dict }) {
  const { openBooking, lang } = useSite();
  const offer = dict.offer;
  const main = offer.main;
  return (
    <section
      id="coaching"
      className="rd-pad-y"
      style={{ borderBottom: `1px solid ${T.line}` }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          marginBottom: 56,
          gap: 24,
        }}
      >
        <Eyebrow>{offer.eyebrow}</Eyebrow>
        <h2
          className="rd-display rd-display-lg"
          style={{
            fontFamily: T.display,
            fontSize: 76,
            color: T.ink,
            lineHeight: 0.95,
            letterSpacing: "-0.01em",
            margin: 0,
            fontWeight: 400,
          }}
        >
          {offer.h_1} <br />
          <span style={{ color: T.accent }}>{offer.h_accent}</span>
        </h2>
        <p
          className="rd-offer-intro"
          style={{
            maxWidth: 760,
            color: T.dim2,
            fontSize: 22,
            lineHeight: 1.5,
            margin: 0,
            whiteSpace: "pre-line",
          }}
        >
          {offer.intro}
        </p>
      </div>

      {/* Photo + main package card — side by side, photo always on left */}
      <div
        className="rd-coaching-row"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 160,
          alignItems: "stretch",
          maxWidth: 1380,
          marginInline: "auto",
          direction: "ltr",
        }}
      >
        <div
          className="rd-coaching-photo"
          style={{
            background: `#1a1a1a url('/shahar-mtb.jpg') center / cover no-repeat`,
            minHeight: 560,
            width: "100%",
          }}
          aria-label="Shahar racing MTB"
        />
        <div
          className="rd-card rd-coaching-card"
          onClick={() => openBooking(main.name)}
          dir="auto"
          style={{
            background: T.accent,
            color: "#fff",
            padding: "56px 48px 48px",
            display: "flex",
            flexDirection: "column",
            gap: 28,
            width: "100%",
            cursor: "pointer",
            position: "relative",
          }}
        >
          <div>
            <div
              className="rd-display"
              style={{
                fontFamily: T.display,
                fontSize: 44,
                lineHeight: 1.02,
                color: "#fff",
              }}
            >
              {main.name}
            </div>
            <div
              className="rd-mono"
              style={{
                fontFamily: T.mono,
                fontSize: 12,
                letterSpacing: "0.14em",
                color: "#fff",
                marginTop: 8,
                textTransform: "uppercase",
                opacity: 0.85,
              }}
            >
              {main.sub}
            </div>
          </div>

          <p
            className="rd-card-who"
            style={{
              margin: 0,
              fontSize: 20,
              lineHeight: 1.5,
              opacity: 0.92,
              whiteSpace: "pre-line",
            }}
          >
            {main.who}
          </p>

          {/* One page per sport */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px" }}>
            {SERVICE_SLUGS.map((slug) => (
              <Link
                key={slug}
                href={`/${lang}/${slug}`}
                className="rd-link"
                style={{
                  color: "inherit",
                  fontFamily: T.mono,
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  textDecoration: "underline",
                  textUnderlineOffset: 4,
                }}
              >
                {SERVICE_PAGES[slug][lang].eyebrow} <Arrow size={11} />
              </Link>
            ))}
          </div>

          <div style={{ height: 1, background: "rgba(0,0,0,0.2)" }} />

          <ul
            style={{
              margin: 0,
              padding: 0,
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {main.includes.map((inc: string, j: number) => (
              <li
                key={j}
                className="rd-card-include"
                style={{
                  fontSize: 18,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  opacity: 0.95,
                }}
              >
                <span
                  className="rd-mono"
                  style={{
                    fontFamily: T.mono,
                    fontSize: 10,
                    opacity: 0.7,
                  }}
                >
                  {String(j + 1).padStart(2, "0")}
                </span>
                {inc}
              </li>
            ))}
          </ul>

          <div
            style={{
              marginTop: "auto",
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <span
              className="rd-card-arrow rd-mono"
              style={{
                fontFamily: T.mono,
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                color: "#fff",
                background: T.bg,
                padding: "14px 20px",
              }}
            >
              {offer.apply} <Arrow size={14} color="#fff" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
