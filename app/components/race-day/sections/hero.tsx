"use client";

import * as React from "react";
import { T, Dict } from "../theme";
import { useSite } from "../context";
import { Arrow, PrimaryBtn, GhostBtn } from "../atoms";

function HeroPhoto({ caption, leg }: { caption: string; leg: string }) {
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
      <span className="sr-only">{`${caption} · ${leg}`}</span>
    </div>
  );
}

export function Hero({ dict }: { dict: Dict }) {
  const { openBooking } = useSite();
  const hero = dict.hero;

  return (
    <section id="hero" className="rd-pad">
      <div
        className="rd-grid-2"
        style={{
          padding: "72px 0 24px",
          gridTemplateColumns: "1.5fr 1fr",
          gap: 8,
          alignItems: "center",
        }}
      >
        <div>
          <h1
            className="rd-display rd-display-xl"
            style={{
              fontFamily: T.display,
              fontSize: 124,
              lineHeight: 0.92,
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
                  </span>
                );
              },
            )}
          </h1>
        </div>
        <HeroPhoto caption={hero.photoCaption} leg={hero.photoLeg} />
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
            return (
              <div key={i} className="rd-hero-sub-line">
                {line}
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
