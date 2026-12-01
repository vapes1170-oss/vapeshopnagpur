import { Navbar } from "@/components/sections/Navbar";
import { HomeBanner } from "@/components/sections/HomeBanner";
import { HeroAndZones } from "@/components/sections/HeroAndZones";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { AboutSection } from "@/components/sections/AboutSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HomeBanner />
        <HeroAndZones />
        <ProductCatalog />
        <AboutSection />
        <ReviewsSection />
        <WhyChooseUs />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
