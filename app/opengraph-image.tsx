import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
export const alt = `${site.name} — Career guidance and university admissions in India`;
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
          background: "#0f2a43",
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
              background: "#173b5b",
              border: "2px solid #4fcb9f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              color: "#4fcb9f",
              fontWeight: 700,
            }}
          >
            ↑
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: 700 }}>{site.name}</span>
            <span style={{ fontSize: "16px", color: "#9eb4c8" }}>{site.descriptor}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div style={{ fontSize: "58px", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
            Choose the right course. Find the right college.
          </div>
          <div style={{ fontSize: "24px", color: "#d1dee9", lineHeight: 1.45 }}>
            Honest, personalised guidance for students, parents and working professionals across India.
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
            color: "#9eb4c8",
          }}
        >
          <span>Guidance only · Verified-first information · Official Partner transparency</span>
          <span style={{ color: "#4fcb9f", fontWeight: 600 }}>India</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
