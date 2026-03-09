import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">
              Get In Touch
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-normal text-heading mb-6">
              Let's Build Something{" "}
              <span className="text-gradient-gold">Extraordinary</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10 font-body text-base">
              Whether you're a startup ready to disrupt or an enterprise looking
              to transform, we'd love to hear from you.
            </p>

            <div className="space-y-6">
              {[
                { icon: Mail, text: "hello@markitome.com" },
                { icon: Phone, text: "+1 (555) 000-0000" },
                { icon: MapPin, text: "United States & India" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground/80 font-body">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors font-body text-sm"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors font-body text-sm"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors font-body text-sm"
            />
            <textarea
              rows={5}
              placeholder="Tell us about your project..."
              className="w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none font-body text-sm"
            />
            <button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-gold text-primary-foreground font-semibold shadow-gold hover:bg-light-blue hover:shadow-none transition-all font-body"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
