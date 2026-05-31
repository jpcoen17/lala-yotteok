"use client";
import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div style={{ minHeight: "100vh", background: "#FFF6EF", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ textAlign: "center", maxWidth: 380 }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>😰</div>
        <h2 className="font-heading" style={{ fontWeight: 800, fontSize: 24, color: "#2B2B2B", marginBottom: 10 }}>Ada yang salah nih!</h2>
        <p style={{ color: "#705C50", marginBottom: 24 }}>Coba refresh halaman atau kembali ke beranda.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={reset} style={{ background: "#E34D4D", color: "white", padding: "12px 24px", borderRadius: 22, fontFamily: "'Baloo 2',sans-serif", fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer" }}>Coba Lagi</button>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", background: "white", color: "#2B2B2B", padding: "12px 24px", borderRadius: 22, fontFamily: "'Baloo 2',sans-serif", fontWeight: 700, fontSize: 15, textDecoration: "none", border: "2px solid rgba(43,43,43,0.1)" }}>Beranda</Link>
        </div>
      </div>
    </div>
  );
}
