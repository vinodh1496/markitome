import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ClientLogos from "@/components/ClientLogos";
import TestimonialsSection from "@/components/TestimonialsSection";
import PartnersSection from "@/components/PartnersSection";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground scroll-smooth">
      <Navbar />
      <div className="pt-[105px]">
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <ClientLogos />
        <TestimonialsSection />
        <PartnersSection />
        <BlogSection />
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
