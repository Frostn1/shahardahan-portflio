"use client";

import { useState } from "react";
import { T, Dict } from "../theme";
import { Eyebrow } from "../atoms";
import { useSite } from "../context";

export function FAQ({ dict }: { dict: Dict }) {
  const cq = dict["common-questions"];
  const items: { question: string; answer: string }[] = cq.questions;
  const [open, setOpen] = useState(0);
  const { lang } = useSite();
  // RTL (Hebrew) mirrors the whole grid: photo column flips to the left and
  // each row's dot/plus swap sides. English stays LTR.
  const dir = lang === "he" ? "rtl" : "ltr";
  return (
    <section
      id="faq"
      className="rd-pad-y"
      style={{ borderBottom: `1px solid ${T.line}` }}
    >
      <div
        className="rd-faq-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "0.7fr 1.3fr 480px",
          gap: 56,
          alignItems: "center",
          direction: dir,
        }}
      >
        <div>
          <Eyebrow>{cq.eyebrow}</Eyebrow>
          <h2
            className="rd-display rd-display-lg"
            style={{
              fontFamily: T.display,
              fontSize: 76,
              color: T.ink,
              lineHeight: 0.95,
              marginTop: 18,
              marginBottom: 0,
              letterSpacing: "-0.01em",
              fontWeight: 400,
            }}
          >
            {cq.h_1} <br />
            <span style={{ color: T.accent }}>{cq.h_accent}</span>
          </h2>
          <p
            style={{
              marginTop: 28,
              color: T.dim2,
              fontSize: 20,
              lineHeight: 1.5,
              maxWidth: 420,
              whiteSpace: "pre-line",
            }}
          >
            {cq.sub}
          </p>
        </div>
        <div>
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="rd-faq"
                onClick={() => setOpen(isOpen ? -1 : i)}
                style={{
                  borderTop: `1px solid ${T.line}`,
                  padding: "22px 12px",
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                  <span
                    style={{
                      display: "inline-block",
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: T.accent,
                      marginTop: 12,
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  />
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: T.font,
                        fontSize: 21,
                        fontWeight: 600,
                        color: T.ink,
                        display: "flex",
                        justifyContent: "flex-start",
                        alignItems: "baseline",
                        gap: 16,
                      }}
                    >
                      <span>{f.question}</span>
                      <span
                        style={{
                          color: T.accent,
                          fontFamily: T.mono,
                          fontWeight: 300,
                          fontSize: 22,
                          lineHeight: 1,
                          transform: isOpen ? "rotate(45deg)" : "rotate(0)",
                          transition: "transform .25s ease",
                          flexShrink: 0,
                        }}
                      >
                        +
                      </span>
                    </div>
                    <div
                      className="rd-faq-content"
                      style={{
                        maxHeight: isOpen ? 600 : 0,
                        opacity: isOpen ? 0.75 : 0,
                        marginTop: isOpen ? 10 : 0,
                        color: T.ink,
                        fontSize: 15,
                        lineHeight: 1.6,
                        maxWidth: 620,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {f.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <div style={{ borderTop: `1px solid ${T.line}` }} />
        </div>

        {/* Photo column — vertically centered on the right side */}
        <div
          className="rd-faq-photo"
          style={{
            width: "100%",
            maxWidth: 480,
            aspectRatio: "3 / 4",
            background: `#141414 url('/shahar-swim.jpg') center / cover no-repeat`,
            alignSelf: "center",
            marginInlineStart: "auto",
          }}
          aria-label="Shahar — triathlon swim leg"
        />
      </div>
    </section>
  );
}
