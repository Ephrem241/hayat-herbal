import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand tokens from globals.css (Satori cannot read CSS variables).
const green950 = "#0F2E14";
const green800 = "#1B4D22";
const green500 = "#3E9B3F";
const leaf = "#6BBF3A";
const gold = "#F2B233";
const cream = "#F8F4E6";

/** Site-wide Open Graph image (1200×630), generated at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px 96px",
        background: `linear-gradient(135deg, ${green950} 0%, ${green800} 100%)`,
        color: "white",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <svg width="96" height="96" viewBox="0 0 48 48">
          <path d="M23 43C10.5 39.5 4.5 27.5 7.5 9.5c12.5 3.5 18.5 15 15.5 33.5Z" fill={leaf} />
          <path d="M25 43c1-17 8.5-28.5 18-33.5 2.5 18-4.5 30.5-18 33.5Z" fill={green500} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 28, color: cream, marginTop: 10 }}>{site.company}</div>
        </div>
      </div>

      <div style={{ width: 120, height: 6, background: gold, borderRadius: 3, marginTop: 56 }} />

      <div style={{ display: "flex", fontSize: 54, fontWeight: 700, marginTop: 36, maxWidth: 960 }}>
        {site.tagline}
      </div>
      <div style={{ display: "flex", fontSize: 30, color: cream, marginTop: 24 }}>
        100% Natural & Pure Ethiopian Herbal Oils, Essential Oils & Herbal Soaps
      </div>

      <div
        style={{
          position: "absolute",
          right: -120,
          bottom: -120,
          width: 420,
          height: 420,
          borderRadius: 9999,
          border: `2px solid ${gold}`,
          opacity: 0.35,
        }}
      />
    </div>,
    size,
  );
}
