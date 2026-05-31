"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  emoji?: string;
  center?: boolean;
  light?: boolean;
}

export function SectionTitle({ title, subtitle, emoji, center = true, light = false }: SectionTitleProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      style={{ textAlign: center ? "center" : "left" }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
        {emoji && <span style={{ fontSize: 30 }}>{emoji}</span>}
        <h2 className="font-heading"
          style={{ fontWeight: 900, fontSize: "clamp(26px,4.5vw,42px)", color: light ? "white" : "#2B2B2B", lineHeight: 1.2, margin: 0 }}>
          {title}
        </h2>
      </div>
      {subtitle && (
        <p style={{ color: light ? "rgba(255,255,255,0.65)" : "#705C50", fontSize: 16, maxWidth: 560, margin: "12px auto 0", lineHeight: 1.65 }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
