import { ImageResponse } from "next/og";
import { OG_IMAGE } from "@/i18n/metadata";

export const alt = OG_IMAGE.alt;
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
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
          background: "#1b1713",
          color: "#f2ede4",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", fontSize: 32, letterSpacing: 2 }}>
          Josep Fernández Ortega
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 132,
            lineHeight: 1,
            fontWeight: 800,
            textTransform: "uppercase",
          }}
        >
          <span>Full Stack</span>
          <span style={{ color: "#ff8a57" }}>Developer</span>
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#bdb3a2" }}>
          Angular · NestJS · Prisma · AI-assisted development
        </div>
      </div>
    ),
    size,
  );
}
