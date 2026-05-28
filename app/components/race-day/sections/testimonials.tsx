"use client";

import { T, Dict } from "../theme";
import { Eyebrow } from "../atoms";

export function Testimonials({ dict }: { dict: Dict }) {
  const items: {
    name: string;
    title: string;
    description: string;
    src?: string;
  }[] = dict.testimonials.testimonials;
  const eyebrow = dict.testimonials.eyebrow;
  return (
    <section
      id="athletes"
      className="rd-pad-y"
      style={{ borderBottom: `1px solid ${T.line}` }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 56,
        }}
      >
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <div className="rd-grid-3" style={{ gap: 40, gridTemplateColumns: "repeat(3, 1fr)" }}>
        {items.map((t, i) => (
          <div
            key={i}
            style={{ display: "flex", flexDirection: "column", gap: 24 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              {t.src && (
                <img
                  src={t.src}
                  alt={t.name}
                  className="rd-testi-avatar"
                  style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                    flexShrink: 0,
                  }}
                />
              )}
              <div>
                <div
                  className="rd-display"
                  style={{
                    fontFamily: T.display,
                    fontSize: 14,
                    color: T.ink,
                    letterSpacing: "0.02em",
                  }}
                >
                  {t.name.toUpperCase()}
                </div>
                <div
                  className="rd-mono"
                  style={{
                    fontFamily: T.mono,
                    fontSize: 11,
                    color: T.dim,
                    marginTop: 4,
                    letterSpacing: "0.06em",
                  }}
                >
                  {t.title}
                </div>
              </div>
            </div>
            <div className="rd-testi-divider" />
            <div
              className="rd-display rd-testi-quote"
              style={{
                fontFamily: T.display,
                fontSize: 64,
                color: T.accent,
                lineHeight: 0.8,
              }}
            >
              "
            </div>
            <p
              style={{
                margin: 0,
                color: T.ink,
                fontSize: 19,
                lineHeight: 1.45,
                whiteSpace: "pre-line",
              }}
            >
              {t.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
