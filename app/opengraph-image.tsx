import { ImageResponse } from "next/og";
import { profile } from "@/lib/site";

/** Share card (LinkedIn, Slack, etc.): name and role on the sky, with clouds. */
export const alt = `${profile.name}, ${profile.role} in ${profile.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** A cloud from rounded blobs, like CloudShape (no outline, flat colour). */
function Cloud({ x, y, scale = 1, color = "#FFFFFF" }: { x: number; y: number; scale?: number; color?: string }) {
  const s = (n: number) => n * scale;
  const blob = (left: number, top: number, w: number, h: number) => (
    <div style={{ position: "absolute", left: s(left), top: s(top), width: s(w), height: s(h), borderRadius: 9999, background: color }} />
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: s(200), height: s(100), display: "flex" }}>
      {blob(10, 62, 180, 38)}
      {blob(22, 34, 80, 60)}
      {blob(62, 8, 92, 80)}
      {blob(118, 40, 68, 52)}
    </div>
  );
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(180deg, #BFE6F7 0%, #EAF3F9 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <Cloud x={860} y={60} scale={1.5} color="#E6F4FB" />
        <Cloud x={-60} y={470} scale={2.1} />
        <Cloud x={760} y={480} scale={2.3} />

        <div style={{ display: "flex", flexDirection: "column", padding: "110px 90px", color: "#0C2438" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ marginTop: 18, fontSize: 38, color: "#0A6A96" }}>
            {`${profile.role} · ${profile.location}`}
          </div>
          <div style={{ marginTop: 26, fontSize: 30, color: "#4A6479", maxWidth: 900 }}>
            E-commerce and property tech · CI/CD · Master of IT, Deakin
          </div>
        </div>
      </div>
    ),
    size,
  );
}
