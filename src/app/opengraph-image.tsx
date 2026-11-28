import { ImageResponse } from "next/og";

export const alt = "The Gentle Nature";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #e4f1df, #fff3cf)",
          color: "#2f3a35",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700 }}>The Gentle Nature</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#4b5a53" }}>Natural hair and skin care</div>
      </div>
    ),
    size,
  );
}
