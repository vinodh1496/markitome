import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import blogAi from "@/assets/blog-ai-skills.jpg";
import blogInstagram from "@/assets/blog-instagram.jpg";
import blogCloud from "@/assets/blog-cloud.jpg";

const posts = [
  {
    title: "The Power of AI in Modern Skill Development",
    category: "Technology",
    image: blogAi,
    excerpt:
      "Discover how artificial intelligence is reshaping personalized learning and creating new pathways for professional development.",
  },
  {
    title: "Instagram Subscription Feature: What Creators Need to Know",
    category: "Social Media",
    image: blogInstagram,
    excerpt:
      "Explore Instagram's latest subscription feature and how creators can leverage it to monetize their content effectively.",
  },
  {
    title: "Cloud Migration: A Strategic Guide for Enterprises",
    category: "Cloud & IT",
    image: blogCloud,
    excerpt:
      "A step-by-step approach to planning, executing, and optimizing your cloud migration for maximum business impact.",
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-24 bg-surface-elevated">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">
            Our Thoughts
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-normal text-heading">
            Insights That Inspire Action
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group border border-border overflow-hidden hover:border-primary/30 transition-all duration-300 hover:shadow-gold hover:-translate-y-1"
              style={{ background: "var(--gradient-card)" }}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <span className="text-xs text-primary font-body uppercase tracking-widest">
                  {post.category}
                </span>
                <h3 className="font-display text-lg font-semibold mb-3 mt-2 text-heading group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 font-body">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-sm text-primary font-medium font-body group-hover:gap-3 transition-all cursor-pointer">
                  Read More <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-primary font-body font-medium hover:gap-3 transition-all border border-primary px-6 py-3 hover:bg-primary hover:text-primary-foreground"
          >
            View All Posts <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
