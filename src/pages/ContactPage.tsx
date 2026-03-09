import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import heroContact from "@/assets/hero-contact.jpg";

const helpOptions = [
  "Management Consulting",
  "Branding & Marketing",
  "Cloud & IT Services",
  "HR Consulting",
  "Finance Optimization",
  "Generative AI",
  "Other",
];

const sourceOptions = [
  "Google Search",
  "Social Media",
  "Referral",
  "Blog / Article",
  "Event / Conference",
  "Other",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", designation: "", help: "", source: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  const inputClass =
    "w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors font-body text-sm";

  return (
    <Layout>
      <section className="relative py-24 bg-gradient-dark overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroContact} alt="Contact Us" className="w-full h-full object-cover opacity-40" />
          
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.p {...fadeUp} className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">
            Get In Touch
          </motion.p>
          <motion.h1 {...fadeUp} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl font-semibold text-heading mb-6">
            Let's Build Something <span className="text-gradient-gold">Extraordinary</span>
          </motion.h1>
        </div>
      </section>

      <section className="py-20 bg-surface-elevated">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-16">
            <motion.div {...fadeUp} className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-normal text-heading mb-4">Reach Out</h2>
                <p className="text-muted-foreground font-body leading-relaxed">
                  Whether you're a startup ready to disrupt or an enterprise looking to transform, we'd love to hear from you.
                </p>
              </div>
              <div className="space-y-5">
                {[
                  { icon: Mail, text: "hello@markitome.com" },
                  { icon: Phone, text: "+1 (555) 000-0000" },
                  { icon: MapPin, text: "United States & India" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-foreground/80 font-body">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.form
              {...fadeUp}
              transition={{ delay: 0.15 }}
              onSubmit={handleSubmit}
              className="lg:col-span-3 space-y-5 p-8 bg-card border border-border"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <input type="text" placeholder="Your Name" className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                <input type="email" placeholder="Your Email" className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <input type="tel" placeholder="Phone Number" className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <input type="text" placeholder="Company Name" className={inputClass} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              </div>
              <input type="text" placeholder="Designation" className={inputClass} value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} />
              <select className={inputClass} value={form.help} onChange={(e) => setForm({ ...form, help: e.target.value })} required>
                <option value="" disabled>What do you need help with?</option>
                {helpOptions.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
              <select className={inputClass} value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })}>
                <option value="" disabled>Where did you know about us?</option>
                {sourceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
              <button type="submit" className="w-full px-8 py-4 bg-gradient-gold text-primary-foreground font-semibold shadow-gold hover:bg-light-blue hover:shadow-none transition-all font-body">
                Send Message
              </button>
            </motion.form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
