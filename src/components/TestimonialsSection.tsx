import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import avatarPsln from "@/assets/avatar-psln.jpg";
import avatarSunil from "@/assets/avatar-sunil.jpg";
import avatarLikith from "@/assets/avatar-likith.jpg";
import avatarDeepak from "@/assets/avatar-deepak.jpg";

const testimonials = [
  {
    name: "PSLN Rao",
    role: "Director, Active Group",
    avatar: avatarPsln,
    content:
      "Their team turned our digital presence around completely. Within two months, we saw our key services ranking on the first page of search results. Truly game-changing.",
  },
  {
    name: "Sunil Srivastava",
    role: "Director, IMRT",
    avatar: avatarSunil,
    content:
      "From website development to full-scale digital marketing, they delivered beyond expectations. Their professionalism and results speak for themselves.",
  },
  {
    name: "Likith Nag",
    role: "MD, Subash Publishing House",
    avatar: avatarLikith,
    content:
      "Premium in pricing but absolutely worth every penny. The strategic approach and attention to detail elevated our brand to a new level.",
  },
  {
    name: "Deepak S",
    role: "CEO, DHRITI IT Solutions",
    avatar: avatarDeepak,
    content:
      "Exceptional service and a thoroughly professional team. They handled our web services and client referrals with outstanding dedication.",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">
            Testimonials
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-normal text-heading">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold"
              style={{ background: "var(--gradient-card)" }}
            >
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-foreground/80 leading-relaxed mb-6 font-body">
                {t.content}
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-semibold text-sm font-body">{t.name}</p>
                  <p className="text-xs text-muted-foreground font-body">
                    {t.role}
                  </p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-primary text-primary"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
