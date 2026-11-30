import { ImageResponse } from "next/og";

export const alt =
  "Josep Fernández Ortega — Full Stack Developer (Angular, NestJS)";
export const size = { width: 1200, height: 630 };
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
