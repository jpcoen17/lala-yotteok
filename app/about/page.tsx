"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const timeline = [
  { year: "2023", title: "Lala Yotteok Lahir! 🎂", desc: "Bermula dari cinta mendalam terhadap masakan Korea, Lala Yotteok hadir membawa authentic Korean street food ke Jogja." },
  { year: "2024", title: "Makin Dikenal 🔥", desc: "Ribuan pelanggan setia, menu makin lengkap, dan semakin banyak cinta dari Jogja dan sekitarnya." },
  { year: "2025", title: "Korean Vibes Everywhere 🇰🇷", desc: "Menghadirkan pengalaman Korean street food yang makin autentik dengan menu baru dan promo spesial." },
];

export default function AboutPage() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <div style={{ minHeight: "100vh", background: "#FFF6EF" }}>
      {/* Hero */}
      <div style={{ paddingTop: 120, paddingBottom: 64, paddingLeft: 16, paddingRight: 16, background: "linear-gradient(135deg,rgba(227,77,77,0.05),#FFF6EF,rgba(247,212,228,0.2))", textAlign: "center" }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div style={{ width: 88, height: 88, borderRadius: "50%", overflow: "hidden", border: "4px solid white", boxShadow: "0 8px 32px rgba(0,0,0,0.15), 0 0 0 6px rgba(227,77,77,0.12)", margin: "0 auto 24px", position: "relative" }}>
            <Image src="/images/logo.jpeg" alt="Lala Yotteok" width={88} height={88} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
          </div>
          <h1 className="font-heading" style={{ fontWeight: 900, fontSize: "clamp(30px,5vw,48px)", color: "#2B2B2B", marginBottom: 8 }}>
            Tentang <span style={{ color: "#E34D4D" }}>Lala Yotteok</span>
          </h1>
          <p style={{ color: "#705C50", fontSize: 18, fontStyle: "italic", fontWeight: 600, marginBottom: 12 }}>"Happy moments with Lala ᕱ ᕱ"</p>
          <p style={{ color: "#705C50", fontSize: 15, maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>
            Kami adalah brand Korean street food yang lahir di Jogja dengan satu misi: menghadirkan cita rasa autentik Korea yang bikin happy moments setiap hari!
          </p>
        </motion.div>
      </div>

      {/* Story */}
      <section style={{ background: "white", padding: "72px 16px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div className="grid-2" style={{ alignItems: "center", gap: 48 }}>
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div style={{ position: "relative", height: 320, borderRadius: 28, overflow: "hidden", boxShadow: "0 16px 48px rgba(0,0,0,0.13)" }}>
                <Image src="/images/lala-tteokbokki-ori.jpeg" alt="Lala Tteokbokki" fill style={{ objectFit: "cover" }} sizes="50vw" />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.35),transparent)" }} />
                <div style={{ position: "absolute", bottom: 20, left: 20 }}>
                  <span className="font-heading" style={{ background: "#FFC857", color: "#2B2B2B", padding: "7px 16px", borderRadius: 999, fontWeight: 800, fontSize: 13 }}>🇰🇷 100% Korean Flavors</span>
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
              <h2 className="font-heading" style={{ fontWeight: 900, fontSize: "clamp(22px,3.5vw,32px)", color: "#2B2B2B", marginBottom: 16 }}>Kenapa Lala Yotteok? 🌶️</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, color: "#705C50", fontSize: 14, lineHeight: 1.75 }}>
                <p>Lala Yotteok hadir karena kami percaya bahwa makanan Korea bukan hanya soal rasa—tapi soal <strong style={{ color: "#2B2B2B" }}>pengalaman dan kebahagiaan</strong> yang dibawa setiap gigitan.</p>
                <p>Dari tteokbokki yang pedas-gurih, rabokki yang comforting, hingga ttangkong ppang yang crunchy—semua dibuat dengan bahan pilihan dan resep autentik dari Korea.</p>
                <p>Berlokasi di <strong style={{ color: "#2B2B2B" }}>Seturan, Yogyakarta</strong>, kami siap melayani semua mahasiswa, keluarga, dan pencinta makanan Korea!</p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 22 }}>
                {["100% Halal 🌙","Authentic Korean 🇰🇷","Affordable 💚","Made with ❤️"].map(tag => (
                  <span key={tag} style={{ background: "rgba(227,77,77,0.09)", color: "#E34D4D", padding: "7px 14px", borderRadius: 999, fontSize: 12, fontWeight: 700, fontFamily: "'Baloo 2',sans-serif", border: "1px solid rgba(227,77,77,0.18)" }}>{tag}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: "#FFF6EF", padding: "72px 16px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }} className="values-grid">
            {[
              { emoji: "🇰🇷", title: "Authentic Korean", desc: "Setiap menu dibuat dengan resep autentik Korea untuk pengalaman terbaik." },
              { emoji: "❤️", title: "Made with Love", desc: "Setiap porsi dibuat dengan penuh cinta dan semangat untuk kamu." },
              { emoji: "😊", title: "Happy Moments", desc: "Kami percaya setiap makanan bisa menciptakan momen kebahagiaan." },
            ].map((m, i) => (
              <motion.div key={m.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ background: "white", borderRadius: 24, padding: "28px 20px", boxShadow: "0 6px 24px rgba(43,43,43,0.07)", textAlign: "center" }}>
                <div style={{ fontSize: 38, marginBottom: 12 }}>{m.emoji}</div>
                <div className="font-heading" style={{ fontWeight: 800, fontSize: 17, color: "#2B2B2B", marginBottom: 8 }}>{m.title}</div>
                <p style={{ color: "#705C50", fontSize: 13, lineHeight: 1.65 }}>{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ background: "white", padding: "72px 16px" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 className="font-heading" style={{ fontWeight: 900, fontSize: "clamp(22px,4vw,34px)", color: "#2B2B2B", textAlign: "center", marginBottom: 40 }}>Perjalanan Kami 🚀</h2>
          <div ref={ref} style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 20, top: 0, bottom: 0, width: 2, background: "rgba(227,77,77,0.15)" }} />
            {timeline.map((t, i) => (
              <motion.div key={t.year} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.15 }}
                style={{ display: "flex", gap: 20, marginBottom: 28 }}>
                <div style={{ flexShrink: 0, width: 40, height: 40, borderRadius: "50%", background: "#E34D4D", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 12, zIndex: 1 }}>{t.year.slice(2)}</div>
                <div style={{ background: "#FFF6EF", borderRadius: 20, padding: "14px 18px", flex: 1 }}>
                  <p style={{ fontSize: 11, color: "#E34D4D", fontWeight: 700, fontFamily: "'Baloo 2',sans-serif", marginBottom: 4 }}>{t.year}</p>
                  <div className="font-heading" style={{ fontWeight: 700, fontSize: 15, color: "#2B2B2B", marginBottom: 4 }}>{t.title}</div>
                  <p style={{ color: "#705C50", fontSize: 13, lineHeight: 1.6 }}>{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div style={{ background: "#2B2B2B", padding: "56px 16px", textAlign: "center" }}>
        <h2 className="font-heading" style={{ fontWeight: 900, fontSize: "clamp(22px,4vw,32px)", color: "white", marginBottom: 20 }}>Yuk, Kunjungi Kami! 🍜</h2>
        <Link href="/order" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#E34D4D", color: "white", padding: "15px 32px", borderRadius: 28, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 17, textDecoration: "none", boxShadow: "0 0 24px rgba(227,77,77,0.35)" }}>
          Order Sekarang 🍜
        </Link>
      </div>
      <style>{`@media(max-width:640px){.values-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
