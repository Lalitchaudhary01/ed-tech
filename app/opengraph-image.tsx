import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101C35",
          color: "#ffffff",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "#1D3152",
              border: "2px solid #E6B86A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              color: "#E6B86A",
              fontWeight: 700,
            }}
          >
            ↑
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: 700 }}>{site.name}</span>
            <span style={{ fontSize: "16px", color: "#E6B86A" }}>{site.tagline}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "940px" }}>
          <div style={{ fontSize: "56px", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.025em" }}>
            Find the Right University. Build the Future You Want.
          </div>
          <div style={{ fontSize: "24px", color: "#cbd5e1", lineHeight: 1.45 }}>
            Discover courses, compare universities and receive personalised admission guidance for India and international education.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94a3b8",
          }}
        >
          <span>India &amp; Study Abroad · Course Discovery · Transparent Comparisons</span>
          <span style={{ color: "#E6B86A", fontWeight: 600 }}>yuktaro.in</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
