"use client";

import * as React from "react";
import { T, Dict } from "../theme";
import { useSite } from "../context";
import { Arrow, PrimaryBtn, GhostBtn } from "../atoms";
import Link from "next/link";

// Eyebrow order is "Triathlon · Road cycling · MTB" in both languages; each word
// links to its service page.
const EYEBROW_SLUGS = ["triathlon-coaching", "road-cycling-coaching", "mtb-coaching"];

function HeroPhoto() {
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 480, marginInline: "auto" }}>
      <div
        style={{
          aspectRatio: "3 / 4",
          background: `#1a1a1a url('/shahar-isaman-3rd-place.jpeg') center top / cover no-repeat`,
          position: "relative",
          overflow: "hidden",
        }}
      />
    </div>
  );
}

export function Hero({ dict }: { dict: Dict }) {
  const { lang, openBooking } = useSite();
  const hero = dict.hero;
  // Headline must stay on two lines (each phrase one row). The lines are set to
  // `nowrap` (see globals.css), so the font is sized with viewport-relative
  // clamps tuned so the longest line just fits — Hebrew is shorter + narrower,
  // so it can run larger. Mobile sizes are handled in globals.css.
  const headlineSize =
    lang === "he" ? "clamp(48px, 6.5vw, 108px)" : "clamp(42px, 4.7vw, 90px)";

  return (
    <section id="hero" className="rd-pad">
      <div
        className="rd-grid-2"
        style={{
          padding: "72px 0 24px",
          gridTemplateColumns: "1.8fr 1fr",
          gap: 8,
          alignItems: "center",
        }}
      >
        <div>
          {hero.eyebrow && (
            <div
              className="rd-mono rd-hero-eyebrow"
              style={{
                fontFamily: T.mono,
                fontSize: 17,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: T.accent,
                marginBottom: 18,
              }}
            >
              <HeroEyebrowLinks text={hero.eyebrow} />
            </div>
          )}
          <h1
            className="rd-display rd-display-xl rd-hero-headline"
            style={{
              fontFamily: T.display,
              fontSize: headlineSize,
              lineHeight: 0.95,
              color: T.ink,
              marginTop: 0,
              marginBottom: 0,
              letterSpacing: "-0.02em",
              fontWeight: 400,
            }}
          >
            {hero.headline_lines.map(
              (
                line: {
                  text?: string;
                  accent?: string;
                  italic?: boolean;
                  color?: "ink" | "accent";
                  size?: number;
                },
                i: number,
              ) => {
                const accentColor =
                  line.color === "ink" ? T.ink : T.accent;
                const accentStyle: React.CSSProperties = {
                  color: accentColor,
                  ...(line.italic
                    ? {
                        fontStyle: "italic",
                        fontFamily: T.font,
                        fontWeight: 700,
                      }
                    : {}),
                };
                // `size` is authored against the 124px desktop base; express it
                // relative (em) so it scales with the responsive headline and
                // stays proportionally smaller on mobile too.
                return (
                  <span
                    key={i}
                    style={{
                      display: "block",
                      ...(line.size
                        ? { fontSize: `${line.size / 124}em` }
                        : {}),
                    }}
                  >
                    {line.text}
                    {line.text && line.accent ? " " : null}
                    {line.accent && <span style={accentStyle}>{line.accent}</span>}
                    {/* Real space between the (block) lines so the H1 text isn't
                        read/extracted as one word (e.g. "הראשונהעד"). */}
                    {i < hero.headline_lines.length - 1 ? " " : null}
                  </span>
                );
              },
            )}
          </h1>
          {hero.tagline && (
            <p
              className="rd-hero-tagline"
              style={{
                marginTop: 24,
                marginBottom: 0,
                fontSize: 20,
                lineHeight: 1.5,
                fontWeight: 500,
                color: T.dim2,
                maxWidth: 460,
                whiteSpace: "pre-line",
              }}
            >
              {hero.tagline}
            </p>
          )}
        </div>
        <HeroPhoto />
      </div>

      <div
        style={{
          padding: "32px 0 72px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          textAlign: "center",
        }}
      >
        <div
          className="rd-hero-sub"
          style={{
            color: T.ink,
            fontSize: "clamp(18px, 2vw, 26px)",
            lineHeight: 1.45,
            opacity: 0.92,
            margin: 0,
            fontWeight: 500,
          }}
        >
          {hero.sub_lines.map((line: string, i: number) => {
            // Empty string is a paragraph spacer.
            if (line === "") {
              return <div key={i} style={{ height: "0.7em" }} />;
            }
            // Credential-style lines mix LTR tokens (e.g. "ABSA Cape Epic",
            // "4×") with RTL Hebrew. Splitting on the bullet separator and
            // isolating each segment in <bdi> stops the Unicode bidi algorithm
            // from reordering numbers/Latin across segments — without it the
            // "4×" detaches from "אפיק ישראל" and jumps to the wrong segment.
            const segments = line.split(" · ");
            return (
              <div key={i} className="rd-hero-sub-line">
                {segments.map((seg, j) => (
                  <React.Fragment key={j}>
                    {j > 0 ? " · " : null}
                    <bdi>{seg}</bdi>
                  </React.Fragment>
                ))}
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <PrimaryBtn onClick={() => openBooking()}>
            {hero.ctaPrimary} <Arrow size={14} color="#fff" />
          </PrimaryBtn>
          <GhostBtn
            onClick={() =>
              document.getElementById("coaching")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            {hero.ctaSecondary}
          </GhostBtn>
        </div>
      </div>
    </section>
  );
}

function HeroEyebrowLinks({ text }: { text: string }) {
  const { lang } = useSite();
  const parts = text.split("·").map((p) => p.trim());
  if (parts.length !== EYEBROW_SLUGS.length) return <>{text}</>;
  return (
    <>
      {parts.map((p, i) => (
        <React.Fragment key={i}>
          {i > 0 && " · "}
          <Link
            href={`/${lang}/${EYEBROW_SLUGS[i]}`}
            className="rd-link"
            style={{ color: "inherit", textDecoration: "none" }}
          >
            {p}
          </Link>
        </React.Fragment>
      ))}
    </>
  );
}
