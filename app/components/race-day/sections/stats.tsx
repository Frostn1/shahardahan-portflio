"use client";

import { T } from "../theme";

export function Stats({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="rd-pad" style={{ borderBottom: `1px solid ${T.line}` }}>
      <div
        className="rd-stats-grid"
        style={{
          borderTop: `1px solid ${T.line}`,
        }}
      >
        {stats.map((s, i) => (
          <div
            key={i}
            className="rd-stat"
            style={{
              padding: "60px 32px",
              borderInlineEnd:
                i < stats.length - 1 ? `1px solid ${T.line}` : "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              textAlign: "center",
              gap: 14,
            }}
          >
            <div
              className="rd-display rd-stat-value"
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
              className="rd-stat-label"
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
