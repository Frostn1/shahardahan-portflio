"use client";

import Link from "next/link";
import { T, Dict } from "../theme";
import { useSite } from "../context";
import { Eyebrow } from "../atoms";
import { SERVICE_PAGES, SERVICE_SLUGS } from "../../../lib/service-pages";

export function Footer({ dict }: { dict: Dict }) {
  const f = dict.footer;
  const { lang } = useSite();

  const legalLinks = [
    { href: `/${lang}/privacy-policy`, label: f.privacy },
    { href: `/${lang}/consumer-health-data`, label: f.healthData },
    { href: `/${lang}/terms`, label: f.terms },
    { href: `/${lang}/accessibility`, label: f.accessibility },
  ];

  const serviceLinks = SERVICE_SLUGS.map((slug) => ({
    href: `/${lang}/${slug}`,
    label: SERVICE_PAGES[slug][lang].eyebrow,
  }));

  return (
    <footer>
      {/* Service pages (one per sport) */}
      <nav
        aria-label={lang === "he" ? "אימונים" : "Coaching"}
        style={{
          padding: "24px clamp(18px, 5vw, 56px)",
          display: "flex",
          gap: 24,
          flexWrap: "wrap",
          borderTop: `1px solid ${T.line}`,
        }}
      >
        {serviceLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rd-link"
            style={{ color: T.ink, textDecoration: "none" }}
          >
            <Eyebrow color={T.ink}>{link.label}</Eyebrow>
          </Link>
        ))}
      </nav>

      {/* Legal links */}
      <div
        style={{
          padding: "24px clamp(18px, 5vw, 56px)",
          display: "flex",
          gap: 24,
          flexWrap: "wrap",
          borderTop: `1px solid ${T.line}`,
        }}
      >
        {legalLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rd-link"
            style={{ color: T.dim, textDecoration: "none" }}
          >
            <Eyebrow>{link.label}</Eyebrow>
          </Link>
        ))}
      </div>

      {/* Identity row */}
      <div
        style={{
          padding: "32px clamp(18px, 5vw, 56px)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
          borderTop: `1px solid ${T.line}`,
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
    </footer>
  );
}
