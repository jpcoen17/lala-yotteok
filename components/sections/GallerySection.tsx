"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SectionTitle } from "@/components/common/SectionTitle";
import { galleryItems } from "@/data/gallery";

export function GallerySection() {
  const [sel, setSel] = useState<string | null>(null);
  const selItem = galleryItems.find(g => g.id === sel);

  return (
    <section style={{ background: "white", padding: "80px 16px" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto" }}>
        <SectionTitle title="Happy Moments" subtitle="Momen kebahagiaan bersama Lala Yotteok yang selalu bikin kangen 📸" emoji="📸" />
        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <motion.div key={item.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ scale: 1.04, zIndex: 5 }}
              onClick={() => setSel(item.id)}
              style={{ position: "relative", aspectRatio: "1", borderRadius: 20, overflow: "hidden", cursor: "pointer", boxShadow: "0 4px 16px rgba(0,0,0,0.09)" }}>
              <Image src={item.image} alt={item.alt} fill style={{ objectFit: "cover", transition: "transform 0.4s ease" }} sizes="200px" />
              <motion.div whileHover={{ opacity: 1 }} initial={{ opacity: 0 }}
                style={{ position: "absolute", inset: 0, background: "rgba(227,77,77,0.22)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>
                🔍
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {sel && selItem && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSel(null)}
            style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.88)", backdropFilter: "blur(8px)", padding: 16 }}>
            <motion.div initial={{ scale: 0.82 }} animate={{ scale: 1 }} exit={{ scale: 0.82 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              onClick={e => e.stopPropagation()}
              style={{ position: "relative", width: "100%", maxWidth: 580, borderRadius: 28, overflow: "hidden" }}>
              <div style={{ position: "relative", aspectRatio: "1" }}>
                <Image src={selItem.image} alt={selItem.alt} fill style={{ objectFit: "cover" }} sizes="100vw" />
              </div>
              <button onClick={() => setSel(null)}
                style={{ position: "absolute", top: 12, right: 12, background: "rgba(0,0,0,0.65)", color: "white", width: 40, height: 40, borderRadius: 14, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
