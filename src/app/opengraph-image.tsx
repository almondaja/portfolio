import { ImageResponse } from "next/og";

export const alt = "Raymond portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#F5F2FF",
          color: "#17152D",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#8155F7", marginBottom: 24 }}>
            Still learning, still building
          </div>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>
            Raymond
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#77738E", marginTop: 24 }}>
            Informatics student / software developer
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#77738E", marginTop: 32 }}>
            Software development · AI · Automation · IoT
          </div>
        </div>

        <div
          style={{
            width: 300,
            height: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#FFFFFF",
            border: "2px solid #8155F7",
            borderRadius: 24,
          }}
        >
          <div style={{ display: "flex", fontSize: 110, fontWeight: 700, letterSpacing: -6, color: "#8155F7" }}>
            R
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}