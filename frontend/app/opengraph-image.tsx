import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/config/seo";

export const alt = SITE_CONFIG.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logoBuffer = readFileSync(
    path.join(process.cwd(), "public", "logo.jpg")
  );
  const logoDataUri = `data:image/jpeg;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #0B1A2B 0%, #15283C 100%)",
          color: "#FDFBF5",
          gap: "48px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            flex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 20,
              fontWeight: 700,
              color: "#FD08FC",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <span>100% Authentic - Nagpur Express Hub</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                fontSize: 58,
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              <span>Vape Shop</span>
              <span style={{ color: "#FD08FC" }}>Nagpur</span>
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 26,
                color: "#CBD5E1",
                lineHeight: 1.35,
              }}
            >
              <span>
                Genuine Disposable Vapes, IQOS ILUMA &amp; Pod Kits with
                30-60 Min Express Delivery.
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "28px",
              fontSize: 20,
              color: "#E2E8F0",
            }}
          >
            <span>QR Code Verified</span>
            <span>30-60m Nagpur Delivery</span>
            <span>Discreet Packaging</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "340px",
            height: "340px",
            borderRadius: "9999px",
            border: "4px solid #FD08FC",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoDataUri}
            alt="Vape Shop Nagpur"
            width={340}
            height={340}
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
