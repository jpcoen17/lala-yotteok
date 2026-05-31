"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { STORE_INFO } from "@/constants";

export function CTASection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <section style={{ background: "#2B2B2B", padding: "96px 16px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center,rgba(227,77,77,0.2),transparent 70%)", pointerEvents: "none" }} />
      <div ref={ref} style={{ maxWidth: 640, margin: "0 auto", textAlign: "center", position: "relative" }}>
        <motion.div animate={{ rotate: [-5, 5, -5] }} transition={{ duration: 4, repeat: Infinity }} style={{ fontSize: 60, marginBottom: 20 }}>🍜</motion.div>
        <motion.h2 className="font-heading"
          initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ fontWeight: 900, fontSize: "clamp(30px,5vw,52px)", color: "white", marginBottom: 14, lineHeight: 1.15 }}>
          Lagi Craving<br /><span style={{ color: "#E34D4D" }}>Korean Food?</span> 🇰🇷
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.15 }}
          style={{ color: "rgba(255,255,255,0.62)", fontSize: 17, marginBottom: 36, lineHeight: 1.65 }}>
          Happy moments with Lala ᕱ ᕱ—order sekarang dan rasakan authentic Korean flavors di Jogja!
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.25 }}
          style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link href="/order" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#E34D4D", color: "white", padding: "16px 34px", borderRadius: 28, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 17, textDecoration: "none", boxShadow: "0 0 24px rgba(227,77,77,0.4)" }}>
              Order Now 🍜
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link href={`https://wa.me/${STORE_INFO.whatsapp}`} target="_blank"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#25D366", color: "white", padding: "16px 34px", borderRadius: 28, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 17, textDecoration: "none" }}>
              💬 WhatsApp Us
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
