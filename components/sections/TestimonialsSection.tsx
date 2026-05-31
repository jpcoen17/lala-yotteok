"use client";
import { useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { SectionTitle } from "@/components/common/SectionTitle";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  const autoRef = useRef(Autoplay({ delay: 3200, stopOnInteraction: false }));
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" }, [autoRef.current]);
  return (
    <section style={{ background: "white", padding: "80px 0" }}>
      <div style={{ paddingLeft: 16, paddingRight: 16 }}>
        <SectionTitle title="Customer Love" subtitle="Kata mereka tentang Lala Yotteok ❤️" emoji="🌟" />
      </div>
      <div style={{ marginTop: 36, overflow: "hidden" }} ref={emblaRef}>
        <div style={{ display: "flex", gap: 16, paddingLeft: 24, paddingRight: 24 }}>
          {testimonials.map(t => (
            <div key={t.id} className="testi-card">
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#F7D4E4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{t.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div className="font-heading" style={{ fontWeight: 700, fontSize: 14, color: "#2B2B2B" }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: "#705C50" }}>{t.item}</div>
                </div>
                <div style={{ fontSize: 11, color: "#705C50" }}>{t.date}</div>
              </div>
              <div style={{ display: "flex", gap: 1, marginBottom: 10 }}>
                {Array.from({ length: t.rating }).map((_, i) => <span key={i} style={{ fontSize: 13 }}>⭐</span>)}
              </div>
              <p style={{ color: "#2B2B2B", fontSize: 13, lineHeight: 1.6 }}>"{t.review}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
