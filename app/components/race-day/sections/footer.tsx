"use client";

import { T, Dict } from "../theme";
import { Eyebrow } from "../atoms";

export function Footer({ dict }: { dict: Dict }) {
  const f = dict.footer;
  return (
    <div
      style={{
        padding: "32px clamp(18px, 5vw, 56px)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 16,
      }}
    >
      <Eyebrow>{f.left}</Eyebrow>
      <Eyebrow>{f.middle}</Eyebrow>
      <a
        href="#hero"
        className="rd-link"
        style={{ color: T.dim, textDecoration: "none" }}
      >
        <Eyebrow>↑ {f.back}</Eyebrow>
      </a>
    </div>
  );
}
