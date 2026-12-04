import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";

export const alt = `${brand.name} — ${brand.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const p = brand.palette;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          backgroundColor: p.background,
          backgroundImage: `radial-gradient(circle at 80% 10%, ${p.primary}88, transparent 55%)`,
          color: "#EEF0FF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 28,
              background: p.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="64" height="64" viewBox="0 0 32 32">
              <path d="M16 8.5 4.5 13.5 16 18.5l11.5-5L16 8.5Z" fill="#fff" />
              <path d="M9 15.8v4.4c0 1.6 3.1 3.3 7 3.3s7-1.7 7-3.3v-4.4l-7 3.1-7-3.1Z" fill="#fff" />
            </svg>
          </div>
          <div style={{ fontSize: 72, fontWeight: 700, display: "flex" }}>
            Edu<span style={{ color: "#A5B4FC" }}>Trone</span>
          </div>
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, marginTop: 48, color: p.accent }}>{brand.tagline}</div>
        <div style={{ fontSize: 30, marginTop: 20, color: "#A9ADDB", maxWidth: 900 }}>
          AI automation for schools, tutoring centers and academies.
        </div>
        <div style={{ position: "absolute", bottom: 50, right: 80, fontSize: 24, color: "#A9ADDB", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: brand.parent.color }} /> Powered by Evotrone
        </div>
      </div>
    ),
    size,
  );
}
