"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { promoItems } from "@/data/promo";

export default function PromoPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#FFF6EF", paddingTop: 110, paddingBottom: 64, paddingLeft: 16, paddingRight: 16 }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span style={{ fontSize: 52, display: "block", marginBottom: 14 }}>🎉</span>
            <h1 className="font-heading" style={{ fontWeight: 900, fontSize: "clamp(28px,5vw,44px)", color: "#2B2B2B", marginBottom: 8 }}>Promo & Special Deals</h1>
            <p style={{ color: "#705C50", fontSize: 16 }}>Hemat lebih banyak dengan promo spesial dari Lala Yotteok!</p>
          </motion.div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="grid-2">
          {promoItems.map((promo, i) => (
            <motion.div key={promo.id}
              initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              style={{ background: "white", borderRadius: 28, overflow: "hidden", boxShadow: "0 6px 24px rgba(43,43,43,0.08)" }}>
              {/* Top */}
              <div style={{ padding: "24px 24px 20px", background: `linear-gradient(135deg,${promo.color}12,${promo.color}20)`, borderBottom: `2px dashed ${promo.color}28` }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: 40, display: "block", marginBottom: 10 }}>{promo.emoji}</span>
                    <h3 className="font-heading" style={{ fontWeight: 800, fontSize: 20, color: "#2B2B2B", marginBottom: 6 }}>{promo.title}</h3>
                    <p style={{ color: "#705C50", fontSize: 13, lineHeight: 1.6 }}>{promo.description}</p>
                  </div>
                  <div style={{ flexShrink: 0 }}>
                    <span className="font-heading" style={{ background: promo.color, color: "white", padding: "6px 14px", borderRadius: 999, fontWeight: 800, fontSize: 13, whiteSpace: "nowrap" }}>{promo.discount}</span>
                  </div>
                </div>
              </div>
              {/* Bottom */}
              <div style={{ padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <p style={{ fontSize: 11, color: "#705C50", fontWeight: 700, fontFamily: "'Baloo 2',sans-serif", marginBottom: 2 }}>BERLAKU:</p>
                  <p className="font-heading" style={{ fontWeight: 700, fontSize: 14, color: "#2B2B2B" }}>{promo.validUntil}</p>
                </div>
                <p style={{ fontSize: 11, color: "#705C50", maxWidth: 160, textAlign: "right", lineHeight: 1.5 }}>{promo.terms}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          style={{ marginTop: 32, background: "#2B2B2B", borderRadius: 28, padding: "36px 28px", textAlign: "center" }}>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, marginBottom: 4 }}>Follow kami untuk promo terbaru!</p>
          <p className="font-heading" style={{ fontWeight: 800, color: "white", fontSize: 22, marginBottom: 4 }}>@lalayotteok</p>
          <p style={{ color: "#FFC857", fontSize: 13, marginBottom: 20 }}>Instagram & TikTok</p>
          <Link href="https://www.instagram.com/lalayotteok/" target="_blank"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)", color: "white", padding: "13px 28px", borderRadius: 22, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 15, textDecoration: "none" }}>
            Follow @lalayotteok 📸
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
