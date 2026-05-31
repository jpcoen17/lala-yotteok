"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const cornerImgs = [
  { src: "/images/lala-tteokbokki-ori.jpeg", alt: "Tteokbokki", cls: "animate-float",   style: { top: 20, left: 0,   width: 150, height: 150 } },
  { src: "/images/rose-tteokbokki.jpeg",     alt: "Rose",        cls: "animate-float-1", style: { top: 0,  right: 0,   width: 150, height: 150 } },
  { src: "/images/ttangkong-30pcs.jpeg",     alt: "Ttangkong",   cls: "animate-float-2", style: { bottom: 40, left: 40, width: 140, height: 140 } },
  { src: "/images/aren-latte.jpeg",          alt: "Latte",       cls: "animate-float-3", style: { bottom: 10, right: 10, width: 140, height: 140 } },
];

export function HeroSection() {
  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", background: "linear-gradient(135deg,#FFF6EF 0%,#FFF6EF 55%,rgba(247,212,228,0.45) 100%)", paddingTop: 100, paddingBottom: 60, paddingLeft: 16, paddingRight: 16, position: "relative", overflow: "hidden" }}>

      {/* subtle top-right blob */}
      <div style={{ position: "absolute", top: 0, right: 0, width: "40%", height: "100%", background: "linear-gradient(to left,rgba(227,77,77,0.04),transparent)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1152, margin: "0 auto", width: "100%" }} className="hero-layout">

        {/* ─── LEFT ─── */}
        <motion.div initial={{ opacity: 0, x: -36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }}>

          {/* badge */}
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(227,77,77,0.1)", color: "#E34D4D", padding: "8px 18px", borderRadius: 999, fontSize: 13, fontFamily: "'Baloo 2',sans-serif", fontWeight: 700, marginBottom: 22, border: "1px solid rgba(227,77,77,0.2)" }}>
            🇰🇷 100% Korean Flavors in Jogja
          </motion.div>

          {/* headline */}
          <motion.h1 className="font-heading"
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            style={{ fontSize: "clamp(38px,6vw,64px)", fontWeight: 900, color: "#2B2B2B", lineHeight: 1.1, marginBottom: 16 }}>
            Korean Comfort<br />
            <span style={{ color: "#E34D4D" }}>Food Jogja</span><br />
            <span style={{ color: "#705C50", fontSize: "clamp(26px,4vw,40px)" }}>ᕱ ᕱ</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            style={{ color: "#705C50", fontSize: 16, lineHeight: 1.7, maxWidth: 440, marginBottom: 32 }}>
            Tteokbokki, rabokki, ttangkong ppang, kopi, minuman segar—semua happy moments bareng Lala ada di sini! 🍜
          </motion.p>

          {/* CTAs */}
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 36 }}>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link href="/menu" style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#E34D4D", color: "white", padding: "14px 26px", borderRadius: 26, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 15, textDecoration: "none", boxShadow: "0 0 20px rgba(227,77,77,0.3)" }}>
                Lihat Menu 🌶️
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link href="/order" style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#2B2B2B", color: "white", padding: "14px 26px", borderRadius: 26, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 15, textDecoration: "none" }}>
                Order Sekarang 🛵
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link href="/visit" style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "white", color: "#2B2B2B", padding: "14px 26px", borderRadius: 26, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 15, textDecoration: "none", border: "2px solid rgba(43,43,43,0.1)", boxShadow: "0 4px 16px rgba(43,43,43,0.07)" }}>
                📍 Visit Store
              </Link>
            </motion.div>
          </motion.div>

          {/* stats */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            style={{ display: "flex", gap: 32 }}>
            {[{ v: "20+", l: "Menu Korea" }, { v: "1K+", l: "Pelanggan" }, { v: "⭐ 5.0", l: "Rating" }].map(s => (
              <div key={s.l} style={{ textAlign: "center" }}>
                <div className="font-heading" style={{ fontWeight: 800, fontSize: 22, color: "#2B2B2B" }}>{s.v}</div>
                <div style={{ fontSize: 12, color: "#705C50" }}>{s.l}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ─── RIGHT (food collage) ─── */}
        <motion.div className="hero-right"
          initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.2 }}
          style={{ position: "relative", height: 520, display: "flex", alignItems: "center", justifyContent: "center" }}>

          {/* corner images */}
          {cornerImgs.map((img, i) => (
            <div key={i} className={img.cls} style={{ position: "absolute", ...img.style, borderRadius: 24, overflow: "hidden", border: "4px solid white", boxShadow: "0 12px 36px rgba(0,0,0,0.14)", zIndex: i + 1 }}>
              <Image src={img.src} alt={img.alt} fill style={{ objectFit: "cover" }} sizes="160px" />
            </div>
          ))}

          {/* center circle */}
          <div className="animate-float-1" style={{ position: "relative", zIndex: 10 }}>
            <div style={{ width: 240, height: 240, borderRadius: "50%", overflow: "hidden", border: "5px solid white", boxShadow: "0 20px 60px rgba(0,0,0,0.18), 0 0 0 8px rgba(227,77,77,0.1)", position: "relative" }}>
              <Image src="/images/rabokki-rose.jpeg" alt="Rabokki Rose" fill style={{ objectFit: "cover" }} sizes="240px" priority />
            </div>
          </div>

          {/* price bubble */}
          <motion.div animate={{ y: [0,-6,0] }} transition={{ duration: 2.5, repeat: Infinity }}
            className="font-heading"
            style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", background: "#FFC857", color: "#2B2B2B", padding: "10px 22px", borderRadius: 999, fontWeight: 800, fontSize: 14, boxShadow: "0 4px 16px rgba(255,200,87,0.4)", whiteSpace: "nowrap", zIndex: 20 }}>
            Mulai Rp 18.750 🍜
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
