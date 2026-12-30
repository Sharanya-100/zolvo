import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        color: "#0A0A0A",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: "#0A0A0A",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 14,
              height: 22,
              borderRadius: 999,
              background: "linear-gradient(180deg, #3ECF8E 0%, #1F9D66 100%)",
            }}
          />
        </div>
        <span style={{ fontSize: 38, fontWeight: 700, letterSpacing: -1 }}>zolvo</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2 }}>
          Indian payroll, without guesswork.
        </div>
        <div style={{ fontSize: 28, color: "#158053" }}>
          PF · ESI · PT · Income Tax · Free portal exports
        </div>
      </div>
    </div>,
    { ...size },
  );
}
