"use client";

import { T } from "../theme";

export function Stats({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="rd-pad" style={{ borderBottom: `1px solid ${T.line}` }}>
      <div
        className="rd-stats-grid"
        style={{ borderTop: `1px solid ${T.line}` }}
      >
        {stats.map((s, i) => (
          <div
            key={i}
            className="rd-stat"
            style={{
              padding: "44px 24px",
              borderInlineEnd:
                i < stats.length - 1 ? `1px solid ${T.line}` : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
            }}
          >
            <span
              className="rd-display rd-stat-line"
              style={{
                fontFamily: T.display,
                fontSize: "clamp(20px, 2.4vw, 32px)",
                lineHeight: 1.1,
                letterSpacing: "0.03em",
                textTransform: "uppercase",
                color: T.ink,
                whiteSpace: "nowrap",
              }}
            >
              {s.value && <span style={{ color: T.accent }}>{s.value} </span>}
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
