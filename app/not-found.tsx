"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", background: "#FFF6EF", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ textAlign: "center", maxWidth: 420 }}>
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
          <div style={{ fontSize: 80, marginBottom: 12 }}>😅</div>
          <h1 className="font-heading" style={{ fontWeight: 900, fontSize: 72, color: "#E34D4D", marginBottom: 6 }}>404</h1>
          <h2 className="font-heading" style={{ fontWeight: 700, fontSize: 24, color: "#2B2B2B", marginBottom: 10 }}>Halaman Tidak Ditemukan</h2>
          <p style={{ color: "#705C50", marginBottom: 28, lineHeight: 1.65 }}>Ups! Kayaknya halaman ini lagi habis seperti menu favorit kita 🍜</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#E34D4D", color: "white", padding: "13px 24px", borderRadius: 22, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 15, textDecoration: "none", boxShadow: "0 0 18px rgba(227,77,77,0.3)" }}>
              🏠 Ke Beranda
            </Link>
            <Link href="/menu" style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "white", color: "#2B2B2B", padding: "13px 24px", borderRadius: 22, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 15, textDecoration: "none", border: "2px solid rgba(43,43,43,0.1)", boxShadow: "0 4px 14px rgba(43,43,43,0.07)" }}>
              🌶️ Lihat Menu
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
