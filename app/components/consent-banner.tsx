"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Theme tokens kept in sync with race-day/theme.ts so the banner matches the site.
const T = {
  bg: "#111111",
  ink: "#f5f3ee",
  dim: "rgba(245,243,238,0.65)",
  line: "rgba(245,243,238,0.12)",
  accent: "#FF5C16",
  font: "var(--font-space-grotesk), system-ui, sans-serif",
};

const STORAGE_KEY = "cookie-consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type ConsentDict = {
  message: string;
  accept: string;
  decline: string;
  learnMore: string;
};

export function ConsentBanner({
  lang,
  dict,
}: {
  lang: string;
  dict: ConsentDict;
}) {
  const [visible, setVisible] = useState(false);

  // Only show the banner if the visitor hasn't decided yet. We check inside an
  // effect (not render) so server and first client render agree → no hydration
  // mismatch.
  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const decide = (granted: boolean) => {
    try {
      localStorage.setItem(STORAGE_KEY, granted ? "granted" : "denied");
    } catch {
      /* private mode / storage disabled — choice just isn't remembered */
    }
    // Consent Mode v2: flip analytics on/off. Defaults were set to "denied"
    // before gtag loaded, so GA only writes cookies once we grant here.
    window.gtag?.("consent", "update", {
      analytics_storage: granted ? "granted" : "denied",
    });
    setVisible(false);
  };

  if (!visible) return null;

  const isRtl = lang === "he";

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={dict.message}
      dir={isRtl ? "rtl" : "ltr"}
      style={{
        position: "fixed",
        left: "max(16px, env(safe-area-inset-left))",
        right: "max(16px, env(safe-area-inset-right))",
        bottom: "max(16px, env(safe-area-inset-bottom))",
        zIndex: 9999,
        margin: "0 auto",
        maxWidth: 720,
        background: T.bg,
        color: T.ink,
        border: `1px solid ${T.line}`,
        borderRadius: 14,
        padding: "16px 18px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 14,
        fontFamily: T.font,
        boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
      }}
    >
      <p
        style={{
          margin: 0,
          flex: "1 1 280px",
          fontSize: 14,
          lineHeight: 1.5,
          color: T.dim,
        }}
      >
        {dict.message}{" "}
        <Link
          href={`/${lang}/privacy-policy`}
          style={{ color: T.ink, textDecoration: "underline" }}
        >
          {dict.learnMore}
        </Link>
      </p>

      <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
        <button
          type="button"
          onClick={() => decide(false)}
          style={{
            cursor: "pointer",
            background: "transparent",
            color: T.dim,
            border: `1px solid ${T.line}`,
            borderRadius: 999,
            padding: "9px 18px",
            fontSize: 13,
            fontWeight: 600,
            fontFamily: T.font,
          }}
        >
          {dict.decline}
        </button>
        <button
          type="button"
          onClick={() => decide(true)}
          style={{
            cursor: "pointer",
            background: T.accent,
            color: "#0a0a0a",
            border: `1px solid ${T.accent}`,
            borderRadius: 999,
            padding: "9px 18px",
            fontSize: 13,
            fontWeight: 700,
            fontFamily: T.font,
          }}
        >
          {dict.accept}
        </button>
      </div>
    </div>
  );
}
