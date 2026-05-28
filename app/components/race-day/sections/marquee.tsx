"use client";

import { T } from "../theme";

export function Marquee({ items }: { items: string[] }) {
  const all = items.concat(items);
  return (
    <div
      dir="ltr"
      style={{
        borderBottom: `1px solid ${T.line}`,
        overflow: "hidden",
        padding: "28px 0",
        direction: "ltr",
        position: "relative",
      }}
    >
      <div
        className="rd-marquee-track"
        dir="ltr"
        style={{
          display: "flex",
          width: "max-content",
          whiteSpace: "nowrap",
          alignItems: "center",
          animation: "rd-marquee 24s linear infinite",
          direction: "ltr",
          willChange: "transform",
        }}
      >
        {all.map((it, i) => (
          <span
            key={i}
            dir="ltr"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 56,
              marginInlineEnd: 56,
              direction: "ltr",
            }}
          >
            <span
              className="rd-display"
              style={{
                fontFamily: T.display,
                fontSize: 36,
                color: T.ink,
                letterSpacing: "0.02em",
              }}
            >
              {it}
            </span>
            <span style={{ width: 8, height: 8, background: T.accent }} />
          </span>
        ))}
      </div>
    </div>
  );
}
