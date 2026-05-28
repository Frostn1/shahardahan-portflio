"use client";

import { T, Dict } from "../theme";
import { useSite } from "../context";
import { Eyebrow } from "../atoms";

export function About({ dict }: { dict: Dict }) {
  const { lang } = useSite();
  const en = lang === "en";
  const about = dict.about;
  return (
    <section
      id="about"
      className="rd-pad-y"
      style={{ borderBottom: `1px solid ${T.line}` }}
    >
      <div
        className="rd-grid-2"
        style={{
          gridTemplateColumns: "0.9fr 1.1fr",
          gap: 10,
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              width: "100%",
              maxWidth: 480,
              marginInline: "auto",
              aspectRatio: "3 / 4",
              background: `#141414 url('/shahar-copenhagen-bike.jpg') center / cover no-repeat`,
              position: "relative",
              overflow: "hidden",
            }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <Eyebrow>{about.eyebrow}</Eyebrow>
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
            {en ? (
              <>
                {about.h_1} <br />
                <span style={{ color: T.accent }}>{about.h_accent}</span> {about.h_2} <br />
                {about.h_3}
              </>
            ) : (
              <>
                {about.h_1} <br />
                <span style={{ color: T.accent }}>{about.h_accent}</span>
                {about.h_3 && (
                  <>
                    <br />
                    {about.h_3}
                  </>
                )}
              </>
            )}
          </h2>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 18,
              maxWidth: 720,
            }}
          >
            {about.paragraphs.map((p: string, i: number) => (
              <p
                key={i}
                style={{
                  margin: 0,
                  color: T.ink,
                  fontSize: 22,
                  lineHeight: 1.5,
                  opacity: 0.9,
                  fontWeight: 500,
                  whiteSpace: "pre-line",
                  textWrap: "balance",
                }}
              >
                {p}
              </p>
            ))}
          </div>
          <div className="rd-about-chips" style={{ display: "flex", gap: 28, marginTop: 8, flexWrap: "wrap" }}>
            {about.chips.map((t: string, i: number) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 6, height: 6, background: T.accent }} />
                <span
                  style={{
                    fontFamily: T.mono,
                    fontSize: 11,
                    color: T.ink,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {t}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
