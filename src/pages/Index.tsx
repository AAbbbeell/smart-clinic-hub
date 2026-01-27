import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { PricingSection } from "@/components/PricingSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { OutreachSection } from "@/components/OutreachSection";
import { HealthTipsSection } from "@/components/HealthTipsSection";
import { QASection } from "@/components/QASection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PricingSection />
        <AppointmentSection />
        <OutreachSection />
        <HealthTipsSection />
        <QASection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
