import { ImageResponse } from "next/og";

export const alt =
  "Sashika Chandrasekara (Sashika Sameera) — IT Infrastructure, Systems Administration, Network Infrastructure & Software Engineering Professional";

export const size = {
  width: 1200,
  height: 630,
};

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
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #070b14 0%, #0d1527 55%, #101f3d 100%)",
          color: "#f0f4f8",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(59, 130, 246, 0.16)",
                border: "2px solid rgba(59, 130, 246, 0.5)",
                color: "#60a5fa",
                fontSize: "22px",
                fontWeight: 800,
              }}
            >
              SC
            </div>
            <div
              style={{
                fontSize: "20px",
                color: "#94a3b8",
                fontWeight: 600,
                display: "flex",
              }}
            >
              Official Portfolio
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "rgba(59, 130, 246, 0.14)",
              border: "1px solid rgba(59, 130, 246, 0.35)",
              color: "#60a5fa",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Kurunegala, Sri Lanka
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#f8fafc",
              letterSpacing: "-0.02em",
              display: "flex",
            }}
          >
            Sashika Chandrasekara
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 600,
              color: "#60a5fa",
              display: "flex",
            }}
          >
            Also known as Sashika Sameera
          </div>
          <div
            style={{
              fontSize: "25px",
              color: "#cbd5e1",
              lineHeight: 1.4,
              maxWidth: "960px",
              display: "flex",
            }}
          >
            IT Support • Systems Administration • Network Infrastructure • Software Engineering
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <div style={{ display: "flex", gap: "24px" }}>
            <span style={{ color: "#e2e8f0" }}>8+ Years IT Experience</span>
            <span>•</span>
            <span style={{ color: "#e2e8f0" }}>CCNA Certified</span>
            <span>•</span>
            <span style={{ color: "#e2e8f0" }}>BSc (Hons) 2:1</span>
          </div>
          <div style={{ color: "#60a5fa", display: "flex" }}>
            sashika-sameera.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
