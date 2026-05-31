"use client";
import { motion } from "framer-motion";

interface FloatingElementProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  amplitude?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function FloatingElement({ children, duration = 3, delay = 0, amplitude = 12, className, style }: FloatingElementProps) {
  return (
    <motion.div className={className} style={style}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}>
      {children}
    </motion.div>
  );
}
