import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Cloud, ExternalLink, Server, Shield, Zap } from "lucide-react";
import heroCloud from "@/assets/hero-cloud.jpg";

const features = [
  { icon: Server, title: "Scalable Infrastructure", description: "Enterprise-grade cloud solutions that grow with your business needs." },
  { icon: Shield, title: "Security First", description: "Industry-leading security protocols to protect your data and applications." },
  { icon: Zap, title: "High Performance", description: "Optimized for speed and reliability with 99.9% uptime guarantee." },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const CloudPage = () => {
  return (
    <Layout>
      <section className="relative py-24 bg-gradient-dark overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroCloud} alt="Markitome Cloud" className="w-full h-full object-cover opacity-40" />
          
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div {...fadeUp} className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-8">
            <Cloud className="w-10 h-10 text-primary" />
          </motion.div>
          <motion.h1 {...fadeUp} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl font-semibold text-heading mb-6">
            Markitome <span className="text-gradient-gold">Cloud</span>
          </motion.h1>
          <motion.p {...fadeUp} transition={{ delay: 0.2 }} className="max-w-2xl mx-auto text-muted-foreground font-body text-lg mb-10">
            Our cloud platform provides businesses with scalable, secure, and high-performance infrastructure solutions tailored to your needs.
          </motion.p>
          <motion.a
            {...fadeUp}
            transition={{ delay: 0.3 }}
            href="https://markitome.cloud"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-primary-foreground font-semibold rounded-lg shadow-gold hover:bg-light-blue hover:shadow-none transition-all font-body"
          >
            Visit Markitome Cloud
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </div>
      </section>

      <section className="py-20 bg-surface-elevated">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-gold transition-all duration-500 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <feat.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{feat.title}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">{feat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CloudPage;
