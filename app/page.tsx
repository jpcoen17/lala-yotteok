import { HeroSection } from "@/components/sections/HeroSection";
import { TopPicksSection } from "@/components/sections/TopPicksSection";
import { MenuTabSection } from "@/components/sections/MenuTabSection";
import { TtangkongSection } from "@/components/sections/TtangkongSection";
import { CombosSection } from "@/components/sections/CombosSection";
import { DeliverySection } from "@/components/sections/DeliverySection";
import { GallerySection } from "@/components/sections/GallerySection";
import { VisitSection } from "@/components/sections/VisitSection";
import { ReservasiSection } from "@/components/sections/ReservasiSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TopPicksSection />
      <TtangkongSection />
      <MenuTabSection />
      <CombosSection />
      <DeliverySection />
      <GallerySection />
      <VisitSection />
      <ReservasiSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
