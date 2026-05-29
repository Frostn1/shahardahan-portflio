"use client";

import { useEffect, useState } from "react";
import { T, SECTIONS, NAV_KEYS, Dict } from "../theme";
import { useSite } from "../context";
import { useMediaQuery } from "../hooks";
import { Arrow, PrimaryBtn } from "../atoms";
import { ScrollBar } from "./scroll-bar";

export function Nav({ navDict }: { navDict: Dict }) {
  const { lang, setLang, openBooking } = useSite();
  const [active, setActive] = useState<string>("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 900px)");

  useEffect(() => {
    const ids = ["hero", ...SECTIONS];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => Boolean(e));
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <ScrollBar />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: isMobile ? "16px 20px" : "20px 56px",
          borderBottom: `1px solid ${T.line}`,
          position: "sticky",
          top: 0,
          background: "rgba(10,10,10,0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          zIndex: 50,
        }}
      >
        <a
          href="#hero"
          style={{ display: "flex", alignItems: "center", gap: 16, textDecoration: "none" }}
        >
          <div
            style={{
              width: isMobile ? 34 : 36,
              height: isMobile ? 34 : 36,
              background: T.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: T.display,
              color: "#fff",
              fontSize: isMobile ? 16 : 17,
            }}
          >
            SD
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span
              className="rd-display"
              style={{
                fontFamily: T.display,
                // English title is longer than the Hebrew, so shrink it a touch
                // on mobile to keep "SHAHAR DAHAN" on one line.
                fontSize: isMobile ? (lang === "en" ? 16 : 23) : 24,
                color: T.ink,
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
              }}
            >
              {navDict.title}
            </span>
            <span
              className="rd-mono"
              style={{
                fontFamily: T.mono,
                fontSize: isMobile ? 11 : 13,
                color: T.dim,
                marginTop: isMobile ? 4 : 5,
                letterSpacing: isMobile ? "0.14em" : "0.18em",
                textTransform: "uppercase",
              }}
            >
              {navDict.subtitle}
            </span>
          </div>
        </a>

        <div className="rd-nav-links">
          {NAV_KEYS.map((key, i) => (
            <a
              key={key}
              href={`#${SECTIONS[i]}`}
              className="rd-link"
              style={{
                fontFamily: T.mono,
                fontSize: 15,
                fontWeight: 600,
                color: active === SECTIONS[i] ? T.accent : T.ink,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "color .15s",
              }}
            >
              {navDict[key]}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <PrimaryBtn
            onClick={() => openBooking()}
            style={{ display: isMobile ? "none" : "inline-flex" }}
          >
            {navDict.cta} <Arrow size={12} color="#fff" />
          </PrimaryBtn>
          <div
            role="button"
            onClick={() => setLang(lang === "en" ? "he" : "en")}
            className="rd-btn"
            style={{
              border: `1px solid ${T.line}`,
              padding: "6px 12px",
              display: "flex",
              gap: 8,
              fontFamily: T.mono,
              fontSize: 11,
              letterSpacing: "0.12em",
              color: T.ink,
            }}
          >
            <span style={{ color: lang === "en" ? T.ink : T.dim }}>EN</span>
            <span style={{ color: T.dim }}>·</span>
            <span style={{ color: lang === "he" ? T.ink : T.dim }}>HE</span>
          </div>
          <button
            className="rd-btn rd-show-mobile"
            onClick={() => setMenuOpen((o) => !o)}
            style={{
              background: "transparent",
              border: `1px solid ${T.line}`,
              padding: 10,
              cursor: "pointer",
              color: T.ink,
            }}
            aria-label="menu"
          >
            <svg
              width="20"
              height="14"
              viewBox="0 0 20 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {menuOpen ? (
                <>
                  <path d="M4 2 L16 12" />
                  <path d="M16 2 L4 12" />
                </>
              ) : (
                <>
                  <path d="M2 3 H18" />
                  <path d="M2 7 H18" />
                  <path d="M2 11 H18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && isMobile && (
        <div
          style={{
            position: "fixed",
            top: 60,
            left: 0,
            right: 0,
            background: T.bg,
            borderBottom: `1px solid ${T.line}`,
            padding: "20px",
            zIndex: 49,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {NAV_KEYS.map((key, i) => (
            <a
              key={key}
              href={`#${SECTIONS[i]}`}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: T.mono,
                fontSize: 16,
                fontWeight: 600,
                color: T.ink,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "14px 0",
                borderBottom: `1px solid ${T.lineSoft}`,
              }}
            >
              {navDict[key]}
            </a>
          ))}
          <PrimaryBtn
            onClick={() => {
              setMenuOpen(false);
              openBooking();
            }}
            style={{ marginTop: 16, justifyContent: "center", width: "100%" }}
          >
            {navDict.cta} <Arrow size={12} color="#fff" />
          </PrimaryBtn>
        </div>
      )}
    </>
  );
}
