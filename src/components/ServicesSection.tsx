import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import serviceOps from "@/assets/service-operations.jpg";
import serviceHr from "@/assets/service-hr.jpg";
import serviceMarketing from "@/assets/service-marketing.jpg";
import serviceBranding from "@/assets/service-branding.jpg";
import serviceCloud from "@/assets/service-cloud.jpg";
import serviceFinance from "@/assets/service-finance.jpg";
import serviceAi from "@/assets/service-ai.jpg";

const services = [
  {
    image: serviceOps,
    title: "Operation Efficiency",
    description:
      "Build a resilient organization that thrives in changing market conditions through streamlined processes and optimized workflows.",
  },
  {
    image: serviceHr,
    title: "HR Consulting & Productivity Optimization",
    description:
      "We don't fix broken systems — we build systems that don't break. Strategic people solutions for sustainable growth.",
  },
  {
    image: serviceMarketing,
    title: "Marketing Strategy & Services",
    description:
      "Ensure your products and services get the attention they deserve with campaigns that deliver measurable ROI.",
  },
  {
    image: serviceBranding,
    title: "Brand Positioning",
    description:
      "Well-positioned brands command sustainable growth. We craft brand identities that resonate and endure.",
  },
  {
    image: serviceCloud,
    title: "Cloud & IT Services",
    description:
      "Transform your tech infrastructure with scalable, secure cloud solutions and modern IT architecture.",
  },
  {
    image: serviceFinance,
    title: "Finance Optimization",
    description:
      "Leverage analytical techniques and smart models for strategic financial decision-making that drives profitability.",
  },
  {
    image: serviceAi,
    title: "Generative AI Optimization",
    description:
      "GAIO helps a brand appear in AI search results when users ask AI or expect a direct response. Harness AI to automate workflows and unlock new avenues of growth.",
  },
];

const ServicesSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-rotate
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % services.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const selected = services[selectedIndex];

  return (
    <section id="services" className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">
            What We Do
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-normal text-heading mb-4">
            Comprehensive Growth Solutions
          </h2>
          <p className="max-w-3xl mx-auto text-muted-foreground font-body">
            We drive business growth through a comprehensive and multi-faceted
            approach that combines Management Consulting, Branding & Marketing,
            and Cloud & IT services.
          </p>
        </motion.div>

        <div
          className="grid md:grid-cols-[280px_1fr] gap-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Left — Service nav (desktop: vertical list, mobile: horizontal scroll) */}
          <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 scrollbar-none">
            {services.map((service, index) => (
              <button
                key={service.title}
                onClick={() => setSelectedIndex(index)}
                className={`text-left whitespace-nowrap md:whitespace-normal px-4 py-3 border-l-2 md:border-l-[3px] transition-all duration-300 font-body text-sm shrink-0 ${
                  index === selectedIndex
                    ? "border-primary text-primary bg-primary/10"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground/30"
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          {/* Right — Active service card */}
          <div className="relative min-h-[400px] md:min-h-[480px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="group bg-card border border-border overflow-hidden hover:border-primary/40 transition-all duration-500 hover:shadow-gold"
              >
                <div className="h-72 md:h-80 overflow-hidden relative">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/15 to-transparent" />
                </div>
                <div className="p-8">
                  <h3 className="font-display text-2xl md:text-3xl font-normal text-heading mb-4 group-hover:text-primary transition-colors">
                    {selected.title}
                  </h3>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed font-body mb-6 max-w-2xl">
                    {selected.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm text-primary font-medium font-body group-hover:gap-3 transition-all cursor-pointer">
                    Know More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
