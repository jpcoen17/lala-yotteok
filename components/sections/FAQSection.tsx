"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionTitle } from "@/components/common/SectionTitle";
import { faqItems } from "@/data/faq";

export function FAQSection() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section style={{ background: "#FFF6EF", padding: "80px 16px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <SectionTitle title="FAQ" subtitle="Pertanyaan yang sering ditanyakan" emoji="❓" />
        <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 10 }}>
          {faqItems.map(item => (
            <div key={item.id} style={{ background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 14px rgba(43,43,43,0.06)" }}>
              <button className="faq-btn" onClick={() => setOpen(open === item.id ? null : item.id)}>
                <span style={{ paddingRight: 16, textAlign: "left" }}>{item.question}</span>
                <motion.div animate={{ rotate: open === item.id ? 180 : 0 }} transition={{ duration: 0.28 }}
                  style={{ flexShrink: 0, width: 32, height: 32, borderRadius: 12, background: "rgba(227,77,77,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#E34D4D" }}>
                  <ChevronDown size={16} />
                </motion.div>
              </button>
              <AnimatePresence>
                {open === item.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}>
                    <div style={{ padding: "0 20px 18px", paddingTop: 14, color: "#705C50", fontSize: 14, lineHeight: 1.7, borderTop: "1px solid rgba(227,77,77,0.08)" }}>
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
