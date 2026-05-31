"use client";
import { SectionTitle } from "@/components/common/SectionTitle";
import { MenuCard } from "@/components/cards/MenuCard";
import { menuItems } from "@/data/menu";

const topPicks = menuItems.filter(m => m.featured);

export function TopPicksSection() {
  return (
    <section style={{ background: "white", padding: "80px 16px", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(to right,#E34D4D,#FFC857,#F7D4E4)" }} />
      <div style={{ maxWidth: 1152, margin: "0 auto" }}>
        <SectionTitle title="Lala Favorites" subtitle="Menu andalan yang bikin nagih dan selalu jadi pilihan utama pelanggan kami 🍜" emoji="🔥" />
        <div className="menu-grid" style={{ marginTop: 36 }}>
          {topPicks.map(item => <MenuCard key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  );
}
