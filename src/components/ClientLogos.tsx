import { motion } from "framer-motion";

const clients = [
  { name: "Asian Paints", logo: "/logos/clients/asian-paints.png" },
  { name: "Axis Bank", logo: "/logos/clients/axis-bank.png" },
  { name: "CA", logo: "/logos/clients/ca.png" },
  { name: "Dell", logo: "/logos/clients/dell.png" },
  { name: "Deloitte", logo: "/logos/clients/deloitte.png" },
  { name: "Genpact", logo: "/logos/clients/genpact.png" },
  { name: "ICICI", logo: "/logos/clients/icici.png" },
  { name: "IIM Indore", logo: "/logos/clients/iim-indore.png" },
  { name: "IIT Guwahati", logo: "/logos/clients/iit-guwahati.png" },
  { name: "IIT Roorkee", logo: "/logos/clients/iit-roorkee.png" },
  { name: "IMRT", logo: "/logos/clients/imrt.png" },
  { name: "Infosys", logo: "/logos/clients/infosys.png" },
  { name: "Kotak", logo: "/logos/clients/kotak.png" },
  { name: "L&T", logo: "/logos/clients/lt.png" },
  { name: "Mahindra Lifespaces", logo: "/logos/clients/mahindra-lifespaces.png" },
  { name: "My Home Group", logo: "/logos/clients/my-home-group.png" },
  { name: "People Combine", logo: "/logos/clients/people-combine.png" },
  { name: "SEW", logo: "/logos/clients/sew.png" },
  { name: "Shantha", logo: "/logos/clients/shantha.png" },
  { name: "TCS", logo: "/logos/clients/tcs.png" },
  { name: "TDP", logo: "/logos/clients/tdp.png" },
  { name: "Wipro", logo: "/logos/clients/wipro.png" },
];

const ClientLogos = () => {
  return (
    <section className="py-16 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm uppercase tracking-[0.3em] text-muted-foreground font-body mb-10"
        >
          Our Clients
        </motion.p>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-6 items-center justify-items-center">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              className="flex items-center justify-center p-3"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="max-h-16 max-w-[120px] object-contain"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
