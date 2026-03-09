import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Building2, Rocket, Globe, TrendingUp, ShoppingCart, Cpu } from "lucide-react";
import heroWhoWeServe from "@/assets/hero-who-we-serve.jpg";

const segments = [
  { icon: Rocket, title: "Startups", description: "From ideation to scale-up, we help startups build strong foundations with lean strategies, branding, and tech infrastructure." },
  { icon: Building2, title: "Small & Medium Enterprises", description: "We empower SMEs to compete at scale through operational efficiency, digital marketing, and smart technology adoption." },
  { icon: Globe, title: "Corporations", description: "Enterprise-grade consulting for large organizations seeking transformation, innovation, and sustainable competitive advantages." },
  { icon: TrendingUp, title: "VC Firms & Investors", description: "Due diligence support, portfolio company growth strategies, and market analysis for informed investment decisions." },
  { icon: ShoppingCart, title: "E-Commerce Businesses", description: "End-to-end solutions from brand positioning and digital marketing to cloud infrastructure for scalable online operations." },
  { icon: Cpu, title: "Tech & SaaS Companies", description: "Product-market fit strategies, growth hacking, cloud optimization, and AI-powered solutions for technology companies." },
];

const industries = [
  "Healthcare", "Education", "Real Estate", "Manufacturing",
  "Retail", "Finance & Banking", "Hospitality", "Media & Entertainment",
  "Logistics", "Agriculture", "Energy", "Legal",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const WhoWeServePage = () => {
  return (
    <Layout>
      <section className="relative py-24 bg-gradient-dark overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroWhoWeServe} alt="Who We Serve" className="w-full h-full object-cover opacity-40" />
          
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.p {...fadeUp} className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">
            Our Clients
          </motion.p>
          <motion.h1 {...fadeUp} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl font-semibold text-heading mb-6">
            Who We <span className="text-gradient-gold">Serve</span>
          </motion.h1>
          <motion.p {...fadeUp} transition={{ delay: 0.2 }} className="max-w-3xl mx-auto text-muted-foreground font-body text-lg">
            We partner with businesses across industries and stages — from ambitious startups to global enterprises.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-surface-elevated">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {segments.map((seg, i) => (
              <motion.div
                key={seg.title}
                {...fadeUp}
                transition={{ delay: i * 0.08 }}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-gold transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <seg.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors">{seg.title}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">{seg.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">Industry Expertise</p>
            <h2 className="font-display text-3xl md:text-5xl font-normal text-heading">
              Across <span className="text-gradient-gold">Industries</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {industries.map((ind, i) => (
              <motion.div
                key={ind}
                {...fadeUp}
                transition={{ delay: i * 0.04 }}
                className="p-4 rounded-xl bg-card border border-border text-center hover:border-primary/30 hover:shadow-gold transition-all duration-300"
              >
                <p className="font-body text-foreground/90 text-sm font-medium">{ind}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WhoWeServePage;
