import { ImageResponse } from "next/og";

export const alt = "Audrey Raymond and Bit on the workbench";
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
          backgroundColor: "#0F120E",
          color: "#F2EBDD",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#63B57A", marginBottom: 24 }}>
            Still learning, still building
          </div>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>
            Audrey Raymond
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#A3AC9B", marginTop: 24 }}>
            Informatics student / software developer
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#A3AC9B", marginTop: 32 }}>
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
            backgroundColor: "#1A2018",
            border: "2px solid #63B57A",
            borderRadius: 24,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 6, height: 46, backgroundColor: "#63B57A" }} />
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                backgroundColor: "#E0A458",
                marginBottom: 18,
              }}
            />
            <div
              style={{
                width: 220,
                height: 170,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#0F120E",
                border: "3px solid #63B57A",
                borderRadius: 24,
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    backgroundColor: "#63B57A",
                    marginRight: 34,
                  }}
                />
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    backgroundColor: "#63B57A",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}