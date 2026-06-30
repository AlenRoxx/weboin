import { ImageResponse } from "next/og";
import { siteConfig } from "@/constants/site";

export const alt = siteConfig.fullName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(59,130,246,0.35), transparent 50%), radial-gradient(circle at 15% 85%, rgba(168,85,247,0.3), transparent 50%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "64px",
              height: "64px",
              borderRadius: "9999px",
              background: "linear-gradient(135deg, #3b82f6, #a855f7, #22d3ee)",
              color: "#050505",
              fontSize: "32px",
              fontWeight: 700,
            }}
          >
            V
          </div>
          <div style={{ display: "flex", fontSize: "36px", fontWeight: 700, color: "#fafafa" }}>
            Vertex
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "64px",
            fontWeight: 700,
            color: "#fafafa",
            lineHeight: 1.1,
            maxWidth: "920px",
          }}
        >
          We design the future of digital experiences.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "32px",
            fontSize: "28px",
            color: "#a1a1aa",
            maxWidth: "760px",
          }}
        >
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
