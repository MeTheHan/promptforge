import { ImageResponse } from "next/og";

export const alt = "PromptForge — Open-Source AI Prompt Studio";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08090a",
          padding: "64px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#f7f8f8",
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                backgroundColor: "#141516",
                border: "1px solid #34343a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "-0.04em",
              }}
            >
              PF
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              PromptForge
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "#0f1011",
              border: "1px solid #23252a",
              fontSize: "18px",
              color: "#d0d6e0",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#27a644",
              }}
            />
            <span>MIT Open Source · $0</span>
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Turn rough ideas into zero-ambiguity AI prompts.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#8a8f98",
              lineHeight: 1.4,
              maxWidth: "880px",
            }}
          >
            105 engineered blueprints across General, Design, Coding, Image,
            Marketing & Community — with XML isolation, live X-Ray & free AI
            refinement.
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div style={{ display: "flex", gap: "14px" }}>
          {[
            "105 Blueprints",
            "XML Input Isolation",
            "Community & Safety Review",
            "EN / TR",
          ].map((label) => (
            <div
              key={label}
              style={{
                padding: "10px 20px",
                borderRadius: "10px",
                backgroundColor: "#0f1011",
                border: "1px solid #23252a",
                color: "#d0d6e0",
                fontSize: "18px",
                fontWeight: 500,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
