import { motion } from "framer-motion";

const partners = [
  { name: "AWS Partner Network", logo: "/logos/partners/aws-partner-network.webp" },
  { name: "GoDaddy Pro", logo: "/logos/partners/godaddy-pro.webp" },
  { name: "GoDaddy", logo: "/logos/partners/godaddy.webp" },
  { name: "Google Cloud Partner", logo: "/logos/partners/google-cloud-partner.webp" },
  { name: "Meta", logo: "/logos/partners/meta.webp" },
];

const PartnersSection = () => {
  return (
    <section className="py-16 bg-surface-elevated">
      <div className="container mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm uppercase tracking-[0.3em] text-muted-foreground font-body mb-10"
        >
          Our Strategic Partners
        </motion.p>

        <div className="flex flex-wrap justify-center gap-8 items-center">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-center p-4"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-16 max-w-[160px] object-contain"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
