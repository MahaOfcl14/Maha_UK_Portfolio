import { ImageResponse } from "next/og";
import { site } from "@/data/content";
export const alt = `${site.name}, ${site.fullTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, color: "#f1f3fb", background: "linear-gradient(125deg,#05060f 45%,#1c0f3d 75%,#062a38)" }}>
      <div style={{ fontSize: 82, lineHeight: 1.05 }}>{site.name}</div>
      <div style={{ fontSize: 38, marginTop: 28, color: "#3fd8f5" }}>{site.fullTitle}</div>
      <div style={{ fontSize: 30, marginTop: 16, color: "#a3abc5" }}>{site.location}</div>
    </div>), size);
}
