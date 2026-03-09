import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Target, Eye, CheckCircle } from "lucide-react";
import heroAbout from "@/assets/hero-about.jpg";

const approach = [
  "Understanding your Business Model",
  "Market Research & Analysis",
  "Identifying Core Competencies",
  "Strategic Planning & Road Mapping",
  "Financial Health Assessment",
  "Operational Optimization",
  "Marketing & Brand Strategy",
  "Technology & Digital Transformation",
  "Talent & Leadership Development",
  "Continuous Improvement & Innovation",
];

const growthDrivers = [
  "Management Consulting",
  "Business Strategy & Planning",
  "Operational Efficiency",
  "HR Consulting & Productivity",
  "Marketing Strategy & Services",
  "Brand Positioning & Identity",
  "Cloud & IT Services",
  "Finance Optimization",
  "Generative AI Optimization",
  "Digital Transformation",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const AboutPage = () => {
  return (
    <Layout>
      {/* Hero with image */}
      <section className="relative py-24 bg-gradient-dark overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroAbout} alt="About Markitome" className="w-full h-full object-cover opacity-40" />
          
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.p {...fadeUp} className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">
            About Markitome
          </motion.p>
          <motion.h1 {...fadeUp} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl font-semibold text-heading mb-6">
            Your Partner in <span className="text-gradient-gold">Exponential Growth</span>
          </motion.h1>
          <motion.p {...fadeUp} transition={{ delay: 0.2 }} className="max-w-3xl mx-auto text-muted-foreground leading-relaxed font-body text-lg">
            Markitome is a growth accelerator that collaborates with companies of all sizes.
            Through innovative strategies, data-driven insights, and tailored solutions,
            we deliver measurable impact at every stage of your journey. With over a decade
            of experience and a global presence since 2013, we combine management consulting,
            branding & marketing, and cloud & IT services to drive transformation for startups
            and enterprises alike.
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-surface-elevated">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">
          <motion.div {...fadeUp} className="p-8 bg-card border border-border hover:border-primary/30 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Eye className="w-7 h-7 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-normal text-heading mb-4">Our Vision</h2>
            <p className="text-muted-foreground font-body leading-relaxed">
              To be a global leader in driving sustainable business growth by empowering
              organizations with innovative strategies, cutting-edge technology, and
              transformative solutions that unlock their full potential.
            </p>
          </motion.div>
          <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="p-8 bg-card border border-border hover:border-primary/30 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-normal text-heading mb-4">Our Mission</h2>
            <p className="text-muted-foreground font-body leading-relaxed">
              To accelerate growth for businesses of all sizes by providing comprehensive,
              data-driven consulting services across management, branding, marketing, and
              technology, enabling them to navigate challenges and seize opportunities for
              extraordinary results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">Our Approach</p>
            <h2 className="font-display text-3xl md:text-5xl font-normal text-heading">
              10 Steps to <span className="text-gradient-gold">Transformation</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {approach.map((step, i) => (
              <motion.div
                key={step}
                {...fadeUp}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm font-body">
                  {i + 1}
                </span>
                <p className="font-body text-foreground/90 group-hover:text-primary transition-colors">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Drivers */}
      <section className="py-20 bg-surface-elevated">
        <div className="container mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">Our Expertise</p>
            <h2 className="font-display text-3xl md:text-5xl font-normal text-heading">
              We Drive Growth <span className="text-gradient-gold">Through</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {growthDrivers.map((item, i) => (
              <motion.div
                key={item}
                {...fadeUp}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-5 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-gold transition-all duration-300"
              >
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="font-body text-foreground/90">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-6 text-center">
          <motion.blockquote {...fadeUp} className="max-w-3xl mx-auto">
            <p className="font-display text-2xl md:text-3xl italic text-foreground/80 mb-4">
              "Every idea sparks an action. Those actions shape a business & this business
              becomes a brand with Markitome."
            </p>
            <cite className="text-primary font-body not-italic font-semibold">— Team Markitome</cite>
          </motion.blockquote>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
