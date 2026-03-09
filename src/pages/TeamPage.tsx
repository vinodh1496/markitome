import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Linkedin } from "lucide-react";
import heroAbout from "@/assets/hero-about.jpg";

const teamMembers = [
  {
    name: "Vivek Rangabhashyam",
    role: "CEO, Founder",
    bio: "Vivek Rangabhashyam is a seasoned branding and marketing expert with a unique blend of experiences spanning diverse industries.",
    photo: "https://markitome.com/wp-content/uploads/2024/06/Vivek.jpg",
    linkedin: "https://www.linkedin.com/in/vivekranga/",
    link: "https://markitome.com/team/vivek-rangabhashyam/",
  },
  {
    name: "Suman Rangabhashyam",
    role: "Director of Operations",
    bio: "Suman Rangabhashyam is a multi-faceted professional with a proven track record of over 30 years in Marketing Finance, and Education.",
    photo: "https://markitome.com/wp-content/uploads/2024/06/SumanRangabashyam-768x768.jpg",
    linkedin: "https://www.linkedin.com/in/sumanrangabhashyam/",
    link: "https://markitome.com/team/suman-rangabhashyam/",
  },
  {
    name: "Dr. Rashmi Kurmati",
    role: "Creative Director",
    bio: "Dr. Rashmi Kurmati is a story teller.. global strategist who traded a predictable path for the high-octane world of turning campaign chaos into cultural gold.",
    photo: "https://markitome.com/wp-content/uploads/2026/02/ImprovedQuality.png",
    linkedin: "https://www.linkedin.com/in/dr-rashmi-kurmati/",
    link: "https://markitome.com/team/rashmi-kurmati/",
  },
  {
    name: "Ravi Namala",
    role: "Senior Graphic Designer",
    bio: "Ravi is a versatile graphic designer with a knack for crafting compelling brand identities, logos, creative ads, and social media visuals.",
    photo: "https://markitome.com/wp-content/uploads/2024/06/RaviDesigner-768x768.jpg",
    linkedin: "https://www.linkedin.com/in/ravinamala/",
    link: "https://markitome.com/team/ravi-namala/",
  },
  {
    name: "Sudheer Dunga",
    role: "Technical Head and Operations",
    bio: "Sudheer is a seasoned AI Developer & Cloud Operations Expert with a decade of experience.",
    photo: "https://markitome.com/wp-content/uploads/2026/02/Sudheer-Dunga-768x774.png",
    linkedin: "https://www.linkedin.com/in/sudheerdunga/",
    link: "https://markitome.com/team/sudheer-dunga/",
  },
  {
    name: "Gowtham Sai Kumar Yarra",
    role: "Senior Video Editor",
    bio: "Passionate about bringing stories to life through the art of editing, specializing in video editing, sound design, and post-production.",
    photo: "https://markitome.com/wp-content/uploads/2025/04/GSK-1-768x730.jpg",
    linkedin: "https://www.linkedin.com/in/gowtham-sk-yarra-24bb5b155/",
    link: "https://markitome.com/team/gowtham-sai-kumar-yerra/",
  },
  {
    name: "Akash Nagarkar",
    role: "Client Account Manager – Markitome Cloud",
    bio: "Akash excels at cultivating lasting partnerships with clients, consistently exceeding their expectations through exceptional service.",
    photo: "https://markitome.com/wp-content/uploads/2024/06/Akash-Nagarkar-Canva-Rework.jpg",
    linkedin: "https://www.linkedin.com/in/akashnagarkar/",
    link: "https://markitome.com/team/akash-nagarkar/",
  },
  {
    name: "Akshita Simran",
    role: "Client Liaison Officer",
    bio: "Akshita is a versatile professional with a strong foundation in project management and team handling, known for excelling in client service and operations.",
    photo: "https://markitome.com/wp-content/uploads/2025/03/akshita.webp",
    linkedin: "https://www.linkedin.com/in/akshitha-simran/",
    link: "https://markitome.com/team/akshita-simran/",
  },
  {
    name: "Skipper",
    role: "Office Mascot",
    bio: "I'm Not Social 🐾",
    photo: "https://markitome.com/wp-content/uploads/2025/03/Skipper-copy.webp",
    linkedin: "",
    link: "",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const TeamPage = () => {
  return (
    <Layout>
      <section className="relative py-24 bg-gradient-dark overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroAbout} alt="Our Team" className="w-full h-full object-cover opacity-40" />
          
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.p {...fadeUp} className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">
            Our People
          </motion.p>
          <motion.h1 {...fadeUp} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl font-semibold text-heading mb-6">
            Meet the <span className="text-gradient-gold">Team</span>
          </motion.h1>
          <motion.p {...fadeUp} transition={{ delay: 0.2 }} className="max-w-2xl mx-auto text-muted-foreground font-body text-lg">
            These are the people whose expertise, creativity, intelligence, skills, and experience will help you become <em>you.</em>
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-surface-elevated">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                {...fadeUp}
                transition={{ delay: i * 0.07 }}
                className="group bg-card border border-border hover:border-primary/30 hover:shadow-gold transition-all duration-500 overflow-hidden"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-display text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary font-body mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">{member.bio}</p>
                  <div className="flex items-center justify-center gap-3">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                      >
                        <Linkedin className="w-4 h-4 text-primary" />
                      </a>
                    )}
                    {member.link && (
                      <a
                        href={member.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary font-body font-medium hover:underline"
                      >
                        Learn More →
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TeamPage;
