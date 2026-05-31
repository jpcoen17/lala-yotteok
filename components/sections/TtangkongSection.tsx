"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionTitle } from "@/components/common/SectionTitle";
import { menuItems } from "@/data/menu";

const flavors = menuItems.filter(m => m.category === "ttangkong");

export function TtangkongSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section style={{ background: "white", padding: "80px 16px" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto" }}>
        <SectionTitle title="Ttangkong Ppang" subtitle="Roti kacang khas Korea, crunchy di luar—lembut di dalam. Berbagai rasa pilihan!" emoji="🥜" />
        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center", marginTop: 44 }} className="grid-2">
          {/* Main image */}
          <motion.div initial={{ opacity: 0, x: -28 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.55 }}>
            <div style={{ position: "relative", height: 380, borderRadius: 28, overflow: "hidden", boxShadow: "0 20px 56px rgba(0,0,0,0.14)" }}>
              <Image src="/images/ttangkong-30pcs.jpeg" alt="Ttangkong Ppang" fill style={{ objectFit: "cover" }} sizes="50vw" />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.38),transparent)" }} />
              <div style={{ position: "absolute", bottom: 20, left: 20 }}>
                <span className="font-heading" style={{ background: "#FFC857", color: "#2B2B2B", padding: "8px 18px", borderRadius: 999, fontWeight: 800, fontSize: 14 }}>
                  🥜 Korean Peanut Bread
                </span>
              </div>
            </div>
          </motion.div>

          {/* Flavor grid */}
          <motion.div initial={{ opacity: 0, x: 28 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.55, delay: 0.1 }}>
            <p style={{ color: "#705C50", fontSize: 15, lineHeight: 1.7, marginBottom: 22 }}>
              Ttangkong Ppang adalah roti kacang khas Korea yang crunchy di luar dan lembut di dalam. Dari classic hingga signature—pastikan coba semua rasanya!
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
              {flavors.slice(0, 9).map((f, i) => (
                <motion.div key={f.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  style={{ position: "relative", height: 100, borderRadius: 18, overflow: "hidden", cursor: "pointer", boxShadow: "0 4px 14px rgba(0,0,0,0.1)" }}>
                  <Image src={f.image} alt={f.name} fill style={{ objectFit: "cover" }} sizes="120px" />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.55),transparent)" }} />
                  {/* hover reveal */}
                  <motion.div whileHover={{ opacity: 1 }} initial={{ opacity: 0 }}
                    style={{ position: "absolute", inset: 0, background: "rgba(255,246,239,0.95)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, padding: 6, textAlign: "center" }}>
                    <span className="font-heading" style={{ fontWeight: 700, fontSize: 10, color: "#E34D4D", lineHeight: 1.3 }}>{f.name}</span>
                    <span style={{ fontWeight: 700, fontSize: 10, color: "#705C50" }}>Rp {f.price.toLocaleString("id-ID")}</span>
                  </motion.div>
                  <div style={{ position: "absolute", bottom: 5, left: 6, right: 6 }}>
                    <p style={{ color: "white", fontSize: 9, fontWeight: 700, fontFamily: "'Baloo 2',sans-serif", lineHeight: 1.2 }}>{f.name}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
