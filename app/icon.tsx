import { ImageResponse } from "next/og";

// Brand favicon: white "SD" on the orange brand square (matches the nav logo).
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FF5C16",
          color: "#ffffff",
          fontSize: 34,
          fontWeight: 900,
          letterSpacing: "-1px",
          fontFamily: "sans-serif",
        }}
      >
        SD
      </div>
    ),
    { ...size },
  );
}
