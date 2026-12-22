import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = profile.name + " — " + profile.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Preview() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "78px 85px",
        background: "linear-gradient(115deg,#e5f4f3,#faf9f6 55%,#f9eee2)",
        color: "#172d30",
      }}
    >
      <div style={{ fontSize: 28, letterSpacing: 4, color: "#125d59" }}>
        {profile.location.toUpperCase()}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 118, letterSpacing: -6, fontWeight: 700 }}>{profile.shortName}</div>
        <div style={{ fontSize: 46, color: "#125d59", marginTop: 12 }}>{profile.title}</div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid #adc9c5",
          paddingTop: 30,
          fontSize: 28,
        }}
      >
        <span>IIIT Ongole and IIT Madras</span>
        <span>{new URL(profile.site).host}</span>
      </div>
    </div>,
    size,
  );
}
