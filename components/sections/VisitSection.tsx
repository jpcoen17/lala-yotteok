"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { SectionTitle } from "@/components/common/SectionTitle";
import { STORE_INFO } from "@/constants";

export function VisitSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section style={{ background: "#FFF6EF", padding: "80px 16px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <SectionTitle title="Kunjungi Kami" subtitle="Datang langsung ke store kami dan nikmati Korean street food yang authentic!" emoji="📍" />
        <div ref={ref} className="grid-2" style={{ marginTop: 40 }}>
          <motion.div initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }}>
            <div style={{ background: "white", borderRadius: 28, padding: "28px 28px 24px", boxShadow: "0 6px 24px rgba(43,43,43,0.08)", height: "100%", boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
                <div style={{ width: 46, height: 46, borderRadius: 14, background: "rgba(227,77,77,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🏪</div>
                <div>
                  <div className="font-heading" style={{ fontWeight: 800, fontSize: 17, color: "#2B2B2B" }}>Lala Yotteok</div>
                  <div style={{ fontSize: 12, color: "#705C50" }}>Korean Street Food Jogja</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 22 }}>
                {[
                  { icon: <MapPin size={14} />, label: "Alamat", value: "Jl. Seturan Raya, Sleman, Yogyakarta" },
                  { icon: <Clock size={14} />, label: "Jam Buka", value: "Setiap Hari, 11.00 – 21.00 WIB" },
                  { icon: <Phone size={14} />, label: "Telepon", value: "081952355504" },
                ].map(info => (
                  <div key={info.label} style={{ display: "flex", gap: 12 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 11, background: "rgba(227,77,77,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#E34D4D", flexShrink: 0 }}>{info.icon}</div>
                    <div>
                      <div style={{ fontSize: 11, color: "#705C50", marginBottom: 1 }}>{info.label}</div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "#2B2B2B" }}>{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <Link href={STORE_INFO.mapUrl} target="_blank"
                  style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#E34D4D", color: "white", padding: "12px 8px", borderRadius: 18, fontFamily: "'Baloo 2',sans-serif", fontWeight: 700, fontSize: 13, textDecoration: "none" }}>
                  <MapPin size={14} /> Google Maps
                </Link>
                <Link href={`https://wa.me/${STORE_INFO.whatsapp}`} target="_blank"
                  style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#25D366", color: "white", padding: "12px 8px", borderRadius: 18, fontFamily: "'Baloo 2',sans-serif", fontWeight: 700, fontSize: 13, textDecoration: "none" }}>
                  <MessageCircle size={14} /> WhatsApp
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
            <div style={{ background: "white", borderRadius: 28, overflow: "hidden", boxShadow: "0 6px 24px rgba(43,43,43,0.08)", height: "100%", minHeight: 300 }}>
              <iframe
                src="https://maps.google.com/maps?q=Lala+Yotteok+Seturan+Yogyakarta&t=&z=15&ie=UTF8&iwloc=&output=embed"
                style={{ width: "100%", height: "100%", minHeight: 300, border: 0, display: "block" }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Lala Yotteok Location" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
