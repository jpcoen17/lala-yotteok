"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { MenuCard } from "@/components/cards/MenuCard";
import { menuItems, menuCategories } from "@/data/menu";

export function MenuTabSection() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? menuItems : menuItems.filter(m => m.category === active);

  return (
    <section style={{ background: "#FFF6EF", padding: "80px 16px" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto" }}>
        <SectionTitle title="Menu Lengkap" subtitle="Jelajahi semua menu lezat Lala Yotteok—dari tteokbokki hingga dessert!" emoji="🌶️" />
        {/* Tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 28 }}>
          {menuCategories.map(cat => (
            <motion.button key={cat.id} onClick={() => setActive(cat.id)}
              className={`cat-tab ${active === cat.id ? "active" : ""}`}
              whileTap={{ scale: 0.97 }}>
              {cat.emoji} {cat.label}
            </motion.button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="menu-grid" style={{ marginTop: 28 }}>
            {filtered.map(item => <MenuCard key={item.id} item={item} />)}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
