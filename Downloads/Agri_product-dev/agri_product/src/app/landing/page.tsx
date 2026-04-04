import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import ServicesSection from "@/components/landing/ServicesSection";
import SmartFarmingDecisions from "@/components/landing/SmartFarmingDecisions";
import HowItWorks from "@/components/landing/HowItWorks";
import RolesSection from "@/components/landing/RolesSection";
import BadgesSection from "@/components/landing/BadgesSection";
import CTASection from "@/components/landing/CTASection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="w-full bg-white overflow-x-hidden">
      <Header />
      <HeroSection />
      <ServicesSection />
      <SmartFarmingDecisions />
      <HowItWorks />
      <RolesSection />
      <BadgesSection />
      <CTASection />
      <FeaturesSection />
      <section>
        <div className="w-full bg-white overflow-x-hidden">
          <Footer />
        </div>
      </section>
    </div>
  );
}