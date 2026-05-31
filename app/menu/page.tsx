"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag } from "lucide-react";
import { menuItems, menuCategories } from "@/data/menu";
import { formatPrice } from "@/lib/utils";
import { WA_NUMBER } from "@/constants";

function SpicyDots({ level }: { level: number }) {
  if (!level) return null;
  return (
    <div style={{ display: "flex", gap: 2, marginBottom: 6 }}>
      {[1,2,3].map(i => <span key={i} style={{ fontSize: 11, opacity: i <= level ? 1 : 0.2 }}>🌶️</span>)}
    </div>
  );
}

function BadgeChip({ text }: { text: string }) {
  const style = text === "Best Seller" ? { background: "#E34D4D", color: "white" }
    : text === "Premium" || text === "Signature" ? { background: "#705C50", color: "white" }
    : { background: "#FFC857", color: "#2B2B2B" };
  return <span style={{ ...style, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 10, padding: "3px 9px", borderRadius: 999 }}>{text}</span>;
}

export default function MenuPage() {
  const [cat, setCat] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let items = cat === "all" ? menuItems : menuItems.filter(i => i.category === cat);
    if (search) items = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase()));
    return items;
  }, [cat, search]);

  return (
    <div style={{ minHeight: "100vh", background: "#FFF6EF" }}>
      {/* Header */}
      <div style={{ paddingTop: 120, paddingBottom: 48, paddingLeft: 16, paddingRight: 16, background: "linear-gradient(135deg,rgba(227,77,77,0.05),#FFF6EF,rgba(247,212,228,0.2))" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <span style={{ fontSize: 48, display: "block", marginBottom: 12 }}>🌶️</span>
            <h1 className="font-heading" style={{ fontWeight: 900, fontSize: "clamp(28px,5vw,44px)", color: "#2B2B2B", marginBottom: 8 }}>Menu Lala Yotteok</h1>
            <p style={{ color: "#705C50", fontSize: 16, marginBottom: 28 }}>100% Korean flavors—pilih favoritmu dan order sekarang!</p>
            <div style={{ position: "relative", maxWidth: 440, margin: "0 auto" }}>
              <Search size={18} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "#705C50", pointerEvents: "none" }} />
              <input type="text" placeholder="Cari menu... (contoh: tteokbokki)"
                value={search} onChange={e => setSearch(e.target.value)}
                style={{ width: "100%", paddingLeft: 48, paddingRight: 16, paddingTop: 15, paddingBottom: 15, background: "white", borderRadius: 28, border: "2px solid rgba(227,77,77,0.12)", fontSize: 14, color: "#2B2B2B", outline: "none", boxShadow: "0 4px 16px rgba(43,43,43,0.06)", fontFamily: "Nunito,sans-serif", boxSizing: "border-box" }} />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sticky category nav */}
      <div style={{ position: "sticky", top: 68, zIndex: 20, background: "rgba(255,246,239,0.96)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", borderBottom: "1px solid rgba(227,77,77,0.1)", padding: "10px 16px" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto", display: "flex", gap: 8, overflowX: "auto", paddingBottom: 2 }} className="scrollbar-hide">
          {menuCategories.map(c => (
            <motion.button key={c.id} onClick={() => setCat(c.id)}
              className={`cat-tab ${cat === c.id ? "active" : ""}`}
              whileTap={{ scale: 0.97 }}>
              {c.emoji} {c.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "32px 16px 80px" }}>
        <p style={{ color: "#705C50", fontSize: 13, fontWeight: 600, marginBottom: 20 }}>{filtered.length} menu ditemukan</p>
        <AnimatePresence mode="wait">
          <motion.div key={cat + search}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="menu-grid">
            {filtered.map(item => {
              const msg = encodeURIComponent(`Halo Lala Yotteok! Saya mau order:\n\n🍜 ${item.name} - ${formatPrice(item.price)}\n\nMohon konfirmasinya!`);
              return (
                <motion.div key={item.id} className="lala-card" whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 380, damping: 24 }}>
                  <div style={{ position: "relative", height: 170, overflow: "hidden", flexShrink: 0 }}>
                    <Image src={item.image} alt={item.name} fill style={{ objectFit: "cover" }} sizes="(max-width:640px) 50vw,25vw" />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.18),transparent 60%)" }} />
                    {item.badge && <div style={{ position: "absolute", top: 10, left: 10 }}><BadgeChip text={item.badge} /></div>}
                    {item.customizable && (
                      <div style={{ position: "absolute", top: 10, right: 10 }}>
                        <span style={{ background: "rgba(255,255,255,0.93)", color: "#705C50", fontFamily: "'Baloo 2',sans-serif", fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 999 }}>✏️ Custom</span>
                      </div>
                    )}
                  </div>
                  <div style={{ padding: "12px 14px 15px", display: "flex", flexDirection: "column", flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 4 }}>
                      <h3 className="font-heading" style={{ fontWeight: 700, fontSize: 14, color: "#2B2B2B", lineHeight: 1.35, flex: 1, margin: 0 }}>{item.name}</h3>
                      <span className="font-heading" style={{ fontWeight: 800, fontSize: 14, color: "#E34D4D", whiteSpace: "nowrap", flexShrink: 0 }}>{formatPrice(item.price)}</span>
                    </div>
                    <SpicyDots level={item.spicyLevel ?? 0} />
                    <p style={{ color: "#705C50", fontSize: 12, lineHeight: 1.5, flex: 1, marginBottom: 12 }}>{item.description}</p>
                    <Link href={`https://wa.me/${WA_NUMBER}?text=${msg}`} target="_blank"
                      style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#E34D4D", color: "white", padding: "10px 0", borderRadius: 16, fontFamily: "'Baloo 2',sans-serif", fontSize: 13, fontWeight: 700, textDecoration: "none", boxShadow: "0 3px 12px rgba(227,77,77,0.22)" }}>
                      <ShoppingBag size={13} /> Order via WA
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{ fontSize: 54, marginBottom: 14 }}>🔍</div>
            <h3 className="font-heading" style={{ fontWeight: 700, fontSize: 20, color: "#2B2B2B", marginBottom: 8 }}>Menu tidak ditemukan</h3>
            <p style={{ color: "#705C50" }}>Coba kata kunci lain atau pilih kategori berbeda</p>
          </div>
        )}
      </div>
    </div>
  );
}
