"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { MenuItem } from "@/types";
import { WA_NUMBER } from "@/constants";

function SpicyDots({ level }: { level: number }) {
  if (!level) return null;
  return (
    <div style={{ display: "flex", gap: 2, marginBottom: 6 }}>
      {[1,2,3].map(i => (
        <span key={i} style={{ fontSize: 11, opacity: i <= level ? 1 : 0.2 }}>🌶️</span>
      ))}
    </div>
  );
}

function BadgeChip({ text }: { text: string }) {
  const style = text === "Best Seller"
    ? { background: "#E34D4D", color: "white" }
    : text === "Premium" || text === "Signature"
    ? { background: "#705C50", color: "white" }
    : { background: "#FFC857", color: "#2B2B2B" };
  return (
    <span style={{ ...style, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 10, padding: "3px 9px", borderRadius: 999, display: "inline-block" }}>
      {text}
    </span>
  );
}

export function MenuCard({ item }: { item: MenuItem }) {
  const msg = encodeURIComponent(`Halo Lala Yotteok! Saya mau order:\n\n🍜 ${item.name} - ${formatPrice(item.price)}\n\nMohon konfirmasinya ya!`);
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${msg}`;

  return (
    <motion.div className="lala-card"
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 380, damping: 24 }}
    >
      {/* Image */}
      <div style={{ position: "relative", height: 170, flexShrink: 0, overflow: "hidden" }}>
        <Image src={item.image} alt={item.name} fill
          style={{ objectFit: "cover" }}
          sizes="(max-width:640px) 50vw,(max-width:1100px) 33vw,25vw"
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.18),transparent 60%)" }} />
        {item.badge && (
          <div style={{ position: "absolute", top: 10, left: 10 }}>
            <BadgeChip text={item.badge} />
          </div>
        )}
        {item.customizable && (
          <div style={{ position: "absolute", top: 10, right: 10 }}>
            <span style={{ background: "rgba(255,255,255,0.93)", color: "#705C50", fontFamily: "'Baloo 2',sans-serif", fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 999 }}>
              ✏️ Custom
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: "13px 14px 15px", display: "flex", flexDirection: "column", flex: 1, gap: 0 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 4 }}>
          <h3 className="font-heading" style={{ fontWeight: 700, fontSize: 14, color: "#2B2B2B", lineHeight: 1.35, flex: 1, margin: 0 }}>
            {item.name}
          </h3>
          <span className="font-heading" style={{ fontWeight: 800, fontSize: 14, color: "#E34D4D", whiteSpace: "nowrap", flexShrink: 0 }}>
            {formatPrice(item.price)}
          </span>
        </div>

        <SpicyDots level={item.spicyLevel ?? 0} />

        <p style={{ color: "#705C50", fontSize: 12, lineHeight: 1.55, flex: 1, marginBottom: 13 }}>
          {item.description}
        </p>

        <Link href={waUrl} target="_blank"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#E34D4D", color: "white", padding: "10px 0", borderRadius: 16, fontFamily: "'Baloo 2',sans-serif", fontSize: 13, fontWeight: 700, textDecoration: "none", boxShadow: "0 3px 12px rgba(227,77,77,0.25)" }}>
          <ShoppingBag size={13} /> Order via WA
        </Link>
      </div>
    </motion.div>
  );
}
