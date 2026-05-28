"use client";

import { T } from "../theme";

export function Stats({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="rd-pad" style={{ borderBottom: `1px solid ${T.line}` }}>
      <div
        className="rd-grid-4"
        style={{
          borderTop: `1px solid ${T.line}`,
          gridTemplateColumns: "repeat(3, 1fr)",
        }}
      >
        {stats.map((s, i) => (
          <div
            key={i}
            style={{
              padding: "60px 32px",
              borderInlineEnd:
                i < stats.length - 1 ? `1px solid ${T.line}` : "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 14,
            }}
          >
            <div
              className="rd-display rd-display-lg"
              style={{
                fontFamily: T.display,
                fontSize: 96,
                color: T.ink,
                lineHeight: 0.9,
                letterSpacing: "-0.02em",
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontFamily: T.font,
                fontSize: 22,
                fontWeight: 600,
                color: T.ink,
                lineHeight: 1.2,
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
