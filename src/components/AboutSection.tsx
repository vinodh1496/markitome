import { motion } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";

const stats = [
  { value: 500, suffix: "+", label: "Clients and Counting" },
  { value: 50, suffix: "+", label: "Global Partners" },
  { value: 200, prefix: "$", suffix: "M+", label: "Client Revenue Generated" },
  { value: 100, suffix: "+", label: "Dedicated Employees" },
];

const StatCard = ({ stat, index }: { stat: typeof stats[0]; index: number }) => {
  const { ref, count } = useCountUp(stat.value, 2000);

  return (
    <motion.div
      ref={ref}
      key={stat.label}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="p-6 bg-card border border-border text-center hover:border-primary/30 hover:shadow-gold transition-all duration-300"
      style={{ background: "var(--gradient-card)" }}
    >
      <p className="font-display text-3xl md:text-4xl font-medium text-gradient-gold mb-2">
        {stat.prefix || ""}{count}{stat.suffix}
      </p>
      <p className="text-sm text-muted-foreground font-body">{stat.label}</p>
    </motion.div>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-surface-elevated">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">
              About Us
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-normal text-heading mb-6">
              Your Partner in{" "}
              <span className="text-gradient-gold">Exponential Growth</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 font-body text-base">
              Markitome is a growth accelerator that collaborates with companies
              of all sizes. Through innovative strategies, data-driven insights,
              and tailored solutions, we deliver measurable impact at every stage
              of your journey.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 font-body text-base">
              With over a decade of experience and a global presence since 2013,
              we combine management consulting, branding & marketing, and cloud
              & IT services to drive transformation for startups and enterprises
              alike.
            </p>

            <blockquote className="border-l-2 border-primary pl-6">
              <p className="italic text-foreground/80 font-display text-lg mb-2">
                "Every idea sparks an action. Those actions shape a business &
                this business becomes a brand with Markitome."
              </p>
              <cite className="text-sm text-primary font-body not-italic">
                — Team Markitome
              </cite>
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <StatCard key={stat.label} stat={stat} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
