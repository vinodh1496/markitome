import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import serviceOps from "@/assets/service-operations.jpg";
import serviceHr from "@/assets/service-hr.jpg";
import serviceMarketing from "@/assets/service-marketing.jpg";
import serviceBranding from "@/assets/service-branding.jpg";
import serviceCloud from "@/assets/service-cloud.jpg";
import serviceFinance from "@/assets/service-finance.jpg";
import serviceAi from "@/assets/service-ai.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  { image: serviceOps, title: "Operation Efficiency", description: "Build a resilient organization that thrives in changing market conditions through streamlined processes and optimized workflows." },
  { image: serviceHr, title: "HR Consulting & Productivity Optimization", description: "We don't fix broken systems — we build systems that don't break. Strategic people solutions for sustainable growth." },
  { image: serviceMarketing, title: "Marketing Strategy & Services", description: "Ensure your products and services get the attention they deserve with campaigns that deliver measurable ROI." },
  { image: serviceBranding, title: "Brand Positioning", description: "Well-positioned brands command sustainable growth. We craft brand identities that resonate and endure." },
  { image: serviceCloud, title: "Cloud & IT Services", description: "Transform your tech infrastructure with scalable, secure cloud solutions and modern IT architecture." },
  { image: serviceFinance, title: "Finance Optimization", description: "Leverage analytical techniques and smart models for strategic financial decision-making that drives profitability." },
  { image: serviceAi, title: "Generative AI Optimization", description: "GAIO helps a brand appear in AI search results when users ask AI or expect a direct response. Harness AI to automate workflows and unlock new avenues of growth." },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const WhatWeDoPage = () => {
  return (
    <Layout>
      <section className="relative py-24 bg-gradient-dark overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="What We Do" className="w-full h-full object-cover opacity-40" />
          
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.p {...fadeUp} className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">
            Our Services
          </motion.p>
          <motion.h1 {...fadeUp} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl font-semibold text-heading mb-6">
            What We <span className="text-gradient-gold">Do</span>
          </motion.h1>
          <motion.p {...fadeUp} transition={{ delay: 0.2 }} className="max-w-3xl mx-auto text-muted-foreground font-body text-lg">
            We drive business growth through a comprehensive and multi-faceted approach that combines
            Management Consulting, Branding & Marketing, and Cloud & IT services.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-surface-elevated">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                {...fadeUp}
                transition={{ delay: i * 0.08 }}
                className="group er border-border overflow-hidden hover:border-primary/30 hover:shadow-gold transition-all duration-500 hover:-translate-y-1"
              >
                <div className="h-52 overflow-hidden relative">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/15 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold mb-normal text-headinghover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">{service.description}</p>
                  <span className="inline-flex items-center gap-2 text-sm text-primary font-medium font-body group-hover:gap-3 transition-all cursor-pointer">
                    Know More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WhatWeDoPage;
