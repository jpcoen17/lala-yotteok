"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/promo", label: "Promo 🔥" },
  { href: "/gallery", label: "Gallery" },
  { href: "/visit", label: "Visit Us" },
  { href: "/about", label: "About" },
];

const S = {
  header: {
    position: "fixed" as const,
    top: 0, left: 0, right: 0,
    zIndex: 100,
    padding: "10px 16px",
  },
  inner: {
    maxWidth: 1152,
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(255,246,239,0.95)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: "1px solid rgba(227,77,77,0.12)",
    borderRadius: 28,
    padding: "10px 20px",
    boxShadow: "0 4px 24px rgba(43,43,43,0.08)",
    gap: 12,
  },
  logo: {
    display: "flex", alignItems: "center", gap: 10,
    textDecoration: "none", flexShrink: 0,
  },
  logoImg: {
    width: 40, height: 40, borderRadius: 14, overflow: "hidden", flexShrink: 0,
  },
  logoText: {
    fontFamily: "'Baloo 2', sans-serif", fontWeight: 800,
    fontSize: 17, color: "#2B2B2B", display: "block", lineHeight: 1.2,
  },
  logoSub: { fontSize: 11, color: "#705C50" },
  nav: { display: "flex", alignItems: "center", gap: 2 },
  cta: {
    display: "flex", alignItems: "center", gap: 8, flexShrink: 0,
  },
  orderBtn: {
    display: "flex", alignItems: "center", gap: 6,
    background: "#E34D4D", color: "white",
    padding: "9px 18px", borderRadius: 20,
    fontFamily: "'Baloo 2', sans-serif", fontWeight: 800,
    fontSize: 14, textDecoration: "none",
    boxShadow: "0 0 16px rgba(227,77,77,0.3)",
    whiteSpace: "nowrap" as const,
  },
  menuBtn: {
    padding: 8, borderRadius: 14,
    background: "rgba(227,77,77,0.1)",
    border: "none", cursor: "pointer",
    color: "#E34D4D", display: "flex",
    alignItems: "center", justifyContent: "center",
  },
};

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header style={S.header}>
        <div style={S.inner}>
          {/* Logo */}
          <Link href="/" style={S.logo}>
            <div style={S.logoImg}>
              <Image src="/images/logo.jpeg" alt="Lala Yotteok" width={40} height={40}
                style={{ objectFit: "cover", width: "100%", height: "100%", display: "block" }} />
            </div>
            <div className="hidden-mobile">
              <span style={S.logoText}>Lala Yotteok</span>
              <span style={S.logoSub}>🇰🇷 Korean Street Food</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav style={S.nav} className="desktop-nav">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={`nav-link ${pathname === link.href ? "active" : ""}`}>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right */}
          <div style={S.cta}>
            <Link href="/order" style={S.orderBtn} className="desktop-order">
              <ShoppingBag size={15} /> Order Now 🍜
            </Link>
            <button onClick={() => setOpen(!open)} style={S.menuBtn} className="mobile-menu-btn">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sheet */}
      <AnimatePresence>
        {open && (
          <motion.div style={{ position: "fixed", inset: 0, zIndex: 99 }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div style={{ position: "absolute", inset: 0, background: "rgba(43,43,43,0.45)", backdropFilter: "blur(4px)" }}
              onClick={() => setOpen(false)} />
            <motion.div
              style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "#FFF6EF", borderRadius: "28px 28px 0 0", padding: "20px 20px 32px", boxShadow: "0 -8px 40px rgba(0,0,0,0.15)" }}
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}>
              <div style={{ width: 48, height: 6, background: "rgba(112,92,80,0.2)", borderRadius: 3, margin: "0 auto 20px" }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      padding: "13px 16px", borderRadius: 18, textDecoration: "none",
                      fontFamily: "'Baloo 2', sans-serif", fontWeight: 700, fontSize: 14,
                      background: pathname === link.href ? "#E34D4D" : "rgba(227,77,77,0.08)",
                      color: pathname === link.href ? "white" : "#2B2B2B",
                    }}>
                    {link.label}
                  </Link>
                ))}
              </div>
              <Link href="/order" onClick={() => setOpen(false)}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#E34D4D", color: "white", padding: "16px", borderRadius: 22, fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, fontSize: 16, textDecoration: "none", boxShadow: "0 0 20px rgba(227,77,77,0.3)" }}>
                <ShoppingBag size={19} /> Order Now 🍜
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile bottom sticky CTA */}
      <div className="mobile-bottom-cta">
        <Link href="/order"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#E34D4D", color: "white", padding: "15px", borderRadius: 22, fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, fontSize: 15, textDecoration: "none", boxShadow: "0 8px 24px rgba(227,77,77,0.4)" }}>
          <ShoppingBag size={17} /> Order Sekarang 🍜
        </Link>
      </div>

      <style>{`
        .hidden-mobile { display: block; }
        .desktop-nav { display: flex; }
        .desktop-order { display: flex; }
        .mobile-menu-btn { display: none; }
        .mobile-bottom-cta { display: none; }
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
        }
        @media (max-width: 640px) {
          .hidden-mobile { display: none; }
          .desktop-order { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .mobile-bottom-cta {
            display: block;
            position: fixed; bottom: 0; left: 0; right: 0;
            z-index: 50; padding: 10px 14px;
            background: rgba(255,246,239,0.95);
            backdrop-filter: blur(10px);
          }
        }
      `}</style>
    </>
  );
}
