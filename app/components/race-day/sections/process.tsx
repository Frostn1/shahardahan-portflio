"use client";

import { T, Dict } from "../theme";
import { Eyebrow } from "../atoms";

export function Process({ dict }: { dict: Dict }) {
  const process = dict.process;
  return (
    <section
      className="rd-pad-y rd-process-sec"
      style={{ borderBottom: `1px solid ${T.line}`, background: T.panel }}
    >
      <div
        className="rd-process-head"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: 56,
          flexWrap: "wrap",
          gap: 24,
        }}
      >
        <div>
          <Eyebrow>{process.eyebrow}</Eyebrow>
          <h2
            className="rd-display rd-display-lg"
            style={{
              fontFamily: T.display,
              fontSize: 76,
              color: T.ink,
              lineHeight: 0.95,
              letterSpacing: "-0.01em",
              marginTop: 18,
              marginBottom: 0,
              fontWeight: 400,
            }}
          >
            {process.h} <span style={{ color: T.accent }}>{process.h_accent}</span>
          </h2>
        </div>
      </div>
      <div className="rd-grid-4" style={{ gap: 1, background: T.line }}>
        {process.steps.map((s: any, i: number) => (
          <div
            key={i}
            className="rd-process-step"
            style={{
              background: T.panel,
              padding: "36px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              minHeight: 280,
            }}
          >
            <div
              className="rd-display rd-process-num"
              style={{
                fontFamily: T.display,
                fontSize: 48,
                color: T.accent,
                lineHeight: 1,
              }}
            >
              {s.n}
            </div>
            <div
              className="rd-display"
              style={{
                fontFamily: T.display,
                fontSize: 32,
                color: T.ink,
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
              }}
            >
              {String(s.t).toUpperCase()}
            </div>
            <div
              style={{
                color: T.ink,
                fontSize: 17,
                lineHeight: 1.55,
                opacity: 0.85,
                whiteSpace: "pre-line",
              }}
            >
              {String(s.d).includes("\n")
                ? s.d
                : String(s.d).replace(/\.\s+/g, ".\n")}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
