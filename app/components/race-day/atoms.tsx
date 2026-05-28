"use client";

import React from "react";
import { T } from "./theme";
import { useSite } from "./context";

export const Arrow: React.FC<{
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ size = 14, color = "currentColor", style }) => {
  const { lang } = useSite();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="square"
      style={{ transform: lang === "he" ? "scaleX(-1)" : "none", ...style }}
    >
      <path d="M5 12 H19 M13 6 L19 12 L13 18" />
    </svg>
  );
};

export const Eyebrow: React.FC<{
  children: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, color = T.dim, style }) => {
  if (children === "" || children === null || children === undefined) return null;
  return (
    <span
      className="rd-mono"
      style={{
        fontFamily: T.mono,
        fontSize: 11,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color,
        ...style,
      }}
    >
      {children}
    </span>
  );
};

export const PrimaryBtn: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
  type?: "button" | "submit";
}> = ({ children, onClick, style, type = "button" }) => (
  <button
    type={type}
    className="rd-btn"
    onClick={onClick}
    style={{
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
      gap: 10,
      ...style,
    }}
  >
    {children}
  </button>
);

export const GhostBtn: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}> = ({ children, onClick, style }) => (
  <button
    className="rd-btn"
    onClick={onClick}
    style={{
      background: "transparent",
      border: `1px solid ${T.ink}`,
      color: T.ink,
      padding: "16px 22px",
      fontFamily: T.mono,
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      cursor: "pointer",
      ...style,
    }}
  >
    {children}
  </button>
);
