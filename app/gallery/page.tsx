import { GallerySection } from "@/components/sections/GallerySection";

export default function GalleryPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#FFF6EF", paddingTop: 90 }}>
      <div style={{ paddingTop: 24, paddingBottom: 0, paddingLeft: 16, paddingRight: 16, textAlign: "center" }}>
        <span style={{ fontSize: 48, display: "block", marginBottom: 12 }}>📸</span>
        <h1 className="font-heading" style={{ fontWeight: 900, fontSize: "clamp(26px,5vw,42px)", color: "#2B2B2B", marginBottom: 8 }}>Gallery</h1>
        <p style={{ color: "#705C50", fontSize: 16 }}>Happy moments bersama Lala Yotteok ❤️</p>
      </div>
      <GallerySection />
    </div>
  );
}
