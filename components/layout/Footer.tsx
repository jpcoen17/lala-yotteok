"use client";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock } from "lucide-react";
import { STORE_INFO, DELIVERY_PLATFORMS } from "@/constants";

export function Footer() {
  return (
    <footer style={{ background: "#2B2B2B", color: "white" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "56px 24px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40 }}>
          {/* Brand */}
          <div style={{ gridColumn: "span 2" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 16, overflow: "hidden" }}>
                <Image src="/images/logo.jpeg" alt="Lala Yotteok" width={48} height={48} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
              </div>
              <div>
                <div className="font-heading" style={{ fontWeight: 800, fontSize: 18 }}>Lala Yotteok</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>🇰🇷 100% Korean Flavors in Jogja</div>
              </div>
            </div>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 1.7, maxWidth: 280, marginBottom: 16 }}>
              Korean comfort food, tteokbokki, rabokki, ttangkong ppang yang bikin happy moments setiap hari. ᕱ ᕱ
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <Link href={STORE_INFO.instagram} target="_blank"
                style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, textDecoration: "none", transition: "background 0.2s" }}>
                📸
              </Link>
              <Link href={STORE_INFO.tiktok} target="_blank"
                style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "white", textDecoration: "none", fontWeight: 700, fontFamily: "'Baloo 2', sans-serif" }}>
                TK
              </Link>
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="font-heading" style={{ fontWeight: 800, fontSize: 15, color: "#FFC857", marginBottom: 16 }}>Info Toko</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { icon: <MapPin size={14} />, text: "Jl. Seturan Raya, Sleman, Yogyakarta" },
                { icon: <Clock size={14} />, text: "Setiap Hari 11.00 – 21.00 WIB" },
                { icon: <Phone size={14} />, text: "081952355504" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ marginTop: 2, color: "#E34D4D", flexShrink: 0 }}>{item.icon}</div>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.5 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Order */}
          <div>
            <div className="font-heading" style={{ fontWeight: 800, fontSize: 15, color: "#FFC857", marginBottom: 16 }}>Order Online</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {DELIVERY_PLATFORMS.map((p) => (
                <Link key={p.id} href={p.url} target="_blank"
                  style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "rgba(255,255,255,0.65)", fontSize: 13, padding: "4px 0", transition: "color 0.2s" }}>
                  <div style={{ width: 24, height: 24, borderRadius: 8, overflow: "hidden", background: "white", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Image src={p.logo} alt={p.name} width={24} height={24} style={{ objectFit: "contain", width: "100%", height: "100%" }} />
                  </div>
                  {p.name}
                </Link>
              ))}
              <Link href={`https://wa.me/${STORE_INFO.whatsapp}`} target="_blank"
                style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "rgba(255,255,255,0.65)", fontSize: 13, padding: "4px 0" }}>
                <span style={{ fontSize: 16 }}>💬</span> WhatsApp Order
              </Link>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: 40, paddingTop: 20, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8 }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>© 2025 Lala Yotteok. All rights reserved.</span>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>Made with ❤️ in Yogyakarta 🇮🇩</span>
        </div>
      </div>
    </footer>
  );
}
