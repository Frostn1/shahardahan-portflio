"use client";

import { useRouter } from "next/navigation";
import { T, Dict } from "../theme";
import { useSite } from "../context";
import { Arrow, Eyebrow, PrimaryBtn } from "../atoms";

export function Apply({ dict }: { dict: Dict }) {
  const { lang } = useSite();
  const router = useRouter();
  const a = dict.apply;
  return (
    <section
      id="apply"
      className="rd-pad-y"
      style={{ borderBottom: `1px solid ${T.line}` }}
    >
      <div
        className="rd-grid-2"
        style={{
          gridTemplateColumns: "1fr 1.2fr",
          gap: 64,
          alignItems: "flex-start",
        }}
      >
        <div>
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h2
            className="rd-display rd-display-lg"
            style={{
              fontFamily: T.display,
              fontSize: 76,
              color: T.ink,
              lineHeight: 0.95,
              letterSpacing: "-0.01em",
              marginTop: 18,
              marginBottom: 0,
              fontWeight: 400,
            }}
          >
            {a.h_1} <br />
            <span style={{ color: T.accent }}>{a.h_accent}</span>
          </h2>
          <p
            style={{
              marginTop: 24,
              color: T.dim2,
              fontSize: 20,
              lineHeight: 1.5,
              maxWidth: 480,
            }}
          >
            {a.intro}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
          <PrimaryBtn onClick={() => router.push(`/${lang}/apply?src=site`)}>
            {a.cta} <Arrow size={14} color="#fff" />
          </PrimaryBtn>
          <Eyebrow>{a.note}</Eyebrow>
        </div>
      </div>
    </section>
  );
}
