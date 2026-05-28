"use client";

import { T } from "../theme";
import { useSite } from "../context";
import { Arrow } from "../atoms";

export function FloatingCta({ label }: { label: string }) {
  const { openBooking } = useSite();
  return (
    <div className="rd-floating-cta">
      <button
        type="button"
        onClick={() => openBooking()}
        className="rd-mono"
        style={{
          width: "100%",
          background: T.accent,
          color: "#fff",
          border: "none",
          padding: "16px 22px",
          fontFamily: T.mono,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          cursor: "pointer",
        }}
      >
        {label} <Arrow size={14} color="#fff" />
      </button>
    </div>
  );
}
