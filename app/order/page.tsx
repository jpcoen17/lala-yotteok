"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { DELIVERY_PLATFORMS, STORE_INFO } from "@/constants";

export default function OrderPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#FFF6EF", paddingTop: 110, paddingBottom: 64, paddingLeft: 16, paddingRight: 16 }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span style={{ fontSize: 52, display: "block", marginBottom: 14 }}>🛵</span>
            <h1 className="font-heading" style={{ fontWeight: 900, fontSize: "clamp(26px,5vw,42px)", color: "#2B2B2B", marginBottom: 8 }}>Order Online</h1>
            <p style={{ color: "#705C50", fontSize: 16 }}>Pilih platform favoritmu dan nikmati Korean food sampai rumah!</p>
          </motion.div>
        </div>

        {/* WA - primary */}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ marginBottom: 14 }}>
          <Link href={`https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent("Halo Lala Yotteok! Saya mau order 🍜\n\nBisa bantu saya memesan?")}`} target="_blank"
            style={{ display: "flex", alignItems: "center", gap: 16, background: "#25D366", color: "white", padding: "20px 22px", borderRadius: 26, textDecoration: "none", boxShadow: "0 8px 28px rgba(37,211,102,0.28)", transition: "transform 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.015)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
            <div style={{ width: 56, height: 56, borderRadius: 18, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0 }}>💬</div>
            <div style={{ flex: 1 }}>
              <div className="font-heading" style={{ fontWeight: 800, fontSize: 18 }}>WhatsApp Order</div>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>Pesan langsung & chat dengan tim kami</p>
              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 2 }}>081952355504</p>
            </div>
            <span style={{ fontSize: 20 }}>→</span>
          </Link>
        </motion.div>

        {/* Platforms */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
          {DELIVERY_PLATFORMS.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 + i * 0.08 }}>
              <Link href={p.url} target="_blank"
                style={{ display: "flex", alignItems: "center", gap: 16, background: "white", padding: "18px 20px", borderRadius: 24, boxShadow: "0 4px 16px rgba(43,43,43,0.07)", textDecoration: "none", border: "2px solid transparent", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(227,77,77,0.2)"; e.currentTarget.style.transform = "scale(1.01)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.transform = "scale(1)"; }}>
                <div style={{ width: 56, height: 56, borderRadius: 18, background: "white", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", padding: 8, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Image src={p.logo} alt={p.name} width={44} height={44} style={{ objectFit: "contain", width: "100%", height: "100%" }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div className="font-heading" style={{ fontWeight: 800, fontSize: 17, color: "#2B2B2B" }}>{p.name}</div>
                  <p style={{ color: "#705C50", fontSize: 13 }}>Order via {p.name} — cepat & mudah!</p>
                </div>
                <div style={{ background: p.color, color: "white", padding: "9px 18px", borderRadius: 18, fontFamily: "'Baloo 2',sans-serif", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>Order →</div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Info */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ background: "rgba(227,77,77,0.06)", border: "1px solid rgba(227,77,77,0.14)", borderRadius: 24, padding: "22px 24px" }}>
          <div className="font-heading" style={{ fontWeight: 800, fontSize: 16, color: "#2B2B2B", marginBottom: 12 }}>ℹ️ Info Order</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, color: "#705C50", fontSize: 13 }}>
            <p>🕐 Jam buka: Setiap hari 11.00 – 21.00 WIB</p>
            <p>📍 Jl. Seturan Raya, Sleman, Yogyakarta</p>
            <p>🛵 Delivery via GoFood, GrabFood, ShopeeFood</p>
            <p>💬 Custom order: WhatsApp 081952355504</p>
            <p>⭐ Semua menu bisa dicustom level pedasnya!</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
