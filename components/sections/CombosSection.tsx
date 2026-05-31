"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionTitle } from "@/components/common/SectionTitle";
import { menuItems } from "@/data/menu";
import { formatPrice } from "@/lib/utils";
import { WA_NUMBER } from "@/constants";

const combos = menuItems.filter(m => m.category === "combo");

export function CombosSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section style={{ background: "#2B2B2B", padding: "80px 16px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at top right,rgba(227,77,77,0.15),transparent 60%),radial-gradient(ellipse at bottom left,rgba(255,200,87,0.1),transparent 60%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
        <SectionTitle title="Combo Deals" subtitle="Hemat lebih banyak dengan paket combo pilihan kami!" emoji="🎁" light />
        <div ref={ref} className="grid-2" style={{ marginTop: 40 }}>
          {combos.map((combo, i) => {
            const waMsg = encodeURIComponent(`Halo Lala Yotteok! Saya mau order:\n\n🎁 ${combo.name} - ${formatPrice(combo.price)}\n\nMohon konfirmasinya!`);
            return (
              <motion.div key={combo.id}
                initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12 }}
                whileHover={{ scale: 1.02 }}
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, overflow: "hidden" }}>
                <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
                  <Image src={combo.image} alt={combo.name} fill style={{ objectFit: "cover" }} sizes="45vw" />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.35),transparent)" }} />
                  <div style={{ position: "absolute", top: 14, left: 14 }}>
                    <span className="font-heading" style={{ background: "#FFC857", color: "#2B2B2B", padding: "5px 14px", borderRadius: 999, fontWeight: 800, fontSize: 13 }}>
                      {combo.badge}
                    </span>
                  </div>
                </div>
                <div style={{ padding: "20px 22px 22px" }}>
                  <h3 className="font-heading" style={{ fontWeight: 800, color: "white", fontSize: 20, marginBottom: 6 }}>{combo.name}</h3>
                  <p style={{ color: "rgba(255,255,255,0.58)", fontSize: 13, marginBottom: 18, lineHeight: 1.55 }}>{combo.description}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                    <span className="font-heading" style={{ fontWeight: 800, color: "#FFC857", fontSize: 24 }}>{formatPrice(combo.price)}</span>
                    <Link href={`https://wa.me/${WA_NUMBER}?text=${waMsg}`} target="_blank"
                      style={{ background: "#E34D4D", color: "white", padding: "10px 20px", borderRadius: 18, fontFamily: "'Baloo 2',sans-serif", fontWeight: 700, fontSize: 14, textDecoration: "none", boxShadow: "0 0 16px rgba(227,77,77,0.3)" }}>
                      Order Now 🍜
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
