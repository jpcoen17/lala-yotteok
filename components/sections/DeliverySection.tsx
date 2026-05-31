"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionTitle } from "@/components/common/SectionTitle";
import { DELIVERY_PLATFORMS, STORE_INFO } from "@/constants";

export function DeliverySection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section style={{ background: "#FFF6EF", padding: "80px 16px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <SectionTitle title="Delivered to Your Door" subtitle="Order dari manapun lewat platform favorit kamu—cepat, mudah, dan lezat sampai di rumah!" emoji="🛵" />
        <div ref={ref} className="delivery-grid">
          {DELIVERY_PLATFORMS.map((p, i) => (
            <motion.div key={p.id}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}>
              <Link href={p.url} target="_blank"
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, background: "white", borderRadius: 28, padding: "32px 24px", boxShadow: "0 6px 24px rgba(43,43,43,0.08)", textDecoration: "none", border: "2px solid transparent", transition: "border-color 0.25s" }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(227,77,77,0.2)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "transparent")}>
                <div style={{ width: 80, height: 80, borderRadius: 22, overflow: "hidden", background: "white", padding: 10, boxShadow: "0 4px 16px rgba(0,0,0,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Image src={p.logo} alt={p.name} width={64} height={64} style={{ objectFit: "contain", width: "100%", height: "100%" }} />
                </div>
                <div style={{ textAlign: "center" }}>
                  <div className="font-heading" style={{ fontWeight: 800, fontSize: 18, color: "#2B2B2B", marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontSize: 13, color: "#705C50" }}>Order via {p.name}</div>
                </div>
                <div style={{ width: "100%", padding: "13px 0", borderRadius: 18, background: p.color, color: "white", fontFamily: "'Baloo 2',sans-serif", fontWeight: 700, fontSize: 14, textAlign: "center" }}>
                  Order di {p.name} →
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* WA */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.35 }} style={{ marginTop: 16 }}>
          <Link href={`https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent("Halo Lala Yotteok! Saya mau order 🍜")}`} target="_blank"
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, background: "#25D366", color: "white", padding: "17px", borderRadius: 26, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 17, textDecoration: "none", boxShadow: "0 8px 24px rgba(37,211,102,0.28)", width: "100%", boxSizing: "border-box" }}>
            <span style={{ fontSize: 22 }}>💬</span> Order via WhatsApp
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
