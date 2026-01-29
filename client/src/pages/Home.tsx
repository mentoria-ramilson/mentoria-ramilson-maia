import HeroSection from "@/components/HeroSection";
import AboutRamilsonSection from "@/components/AboutRamilsonSection";
import AboutMentorship from "@/components/AboutMentorship";
import ModulesSection from "@/components/ModulesSection";
import DifferentialsSection from "@/components/DifferentialsSection";
import BonusSection from "@/components/BonusSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <AboutRamilsonSection />
      <AboutMentorship />
      <ModulesSection />
      <DifferentialsSection />
      <BonusSection />
      <CTASection />
      <Footer />
    </div>
  );
}
