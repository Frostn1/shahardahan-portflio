import { ImageResponse } from "next/og";

// Social share card: white "SD" lockup on the orange brand background.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Shahar Dahan — Endurance Coach";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#FF5C16",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 300,
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: "-12px",
          }}
        >
          SD
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            marginTop: 28,
            letterSpacing: "2px",
          }}
        >
          SHAHAR DAHAN
        </div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 500,
            marginTop: 14,
            letterSpacing: "10px",
            opacity: 0.9,
          }}
        >
          ENDURANCE COACH
        </div>
      </div>
    ),
    { ...size },
  );
}
