import Link from "next/link";
import React from "react";

export const Eyebrow = ({
  children,
  num,
}: {
  children: React.ReactNode;
  num?: string;
}) => (
  <div className="eyebrow">
    {num && <span className="eyebrow-num">{num}</span>}
    <span className="eyebrow-line" />
    <span>{children}</span>
  </div>
);

export const AccentBar = ({
  rotate = -2,
  w = 220,
}: {
  rotate?: number;
  w?: number;
}) => (
  <span
    className="accentbar"
    style={{ width: w, transform: `rotate(${rotate}deg)` }}
  />
);

export const ArrowForward = ({
  size = 20,
  className = "",
}: {
  size?: number;
  className?: string;
}) => (
  <svg
    className={`arrow-fwd ${className}`}
    viewBox="0 0 24 24"
    width={size}
    height={size}
    aria-hidden="true"
  >
    <path
      d="M10 5l7 7-7 7"
      stroke="currentColor"
      strokeWidth="2.2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ArrowBack = ({
  size = 20,
  className = "",
}: {
  size?: number;
  className?: string;
}) => (
  <svg
    className={`arrow-back ${className}`}
    viewBox="0 0 24 24"
    width={size}
    height={size}
    aria-hidden="true"
  >
    <path
      d="M14 5l-7 7 7 7"
      stroke="currentColor"
      strokeWidth="2.2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PrimaryCTA = ({
  children,
  href = "#contact",
  big,
}: {
  children: React.ReactNode;
  href?: string;
  big?: boolean;
}) => (
  <Link className={`cta-primary ${big ? "cta-big" : ""}`} href={href}>
    <span>{children}</span>
    <ArrowForward />
  </Link>
);

export const GhostCTA = ({
  children,
  href = "#offer",
}: {
  children: React.ReactNode;
  href?: string;
}) => (
  <Link className="cta-ghost" href={href}>
    <span>{children}</span>
    <ArrowForward size={16} className="cta-ghost-arrow" />
  </Link>
);
