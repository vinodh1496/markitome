import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import blogAi from "@/assets/blog-ai-skills.jpg";
import blogInstagram from "@/assets/blog-instagram.jpg";
import blogCloud from "@/assets/blog-cloud.jpg";
import heroAbout from "@/assets/hero-about.jpg";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const posts = [
  { title: "The Power of AI in Modern Skill Development", category: "Technology", image: blogAi, excerpt: "Discover how artificial intelligence is reshaping personalized learning and creating new pathways for professional development." },
  { title: "Instagram Subscription Feature: What Creators Need to Know", category: "Social Media", image: blogInstagram, excerpt: "Explore Instagram's latest subscription feature and how creators can leverage it to monetize their content effectively." },
  { title: "Cloud Migration: A Strategic Guide for Enterprises", category: "Cloud & IT", image: blogCloud, excerpt: "A step-by-step approach to planning, executing, and optimizing your cloud migration for maximum business impact." },
  { title: "Instagram Marketing Trends 2024", category: "Marketing", image: blogInstagram, excerpt: "Stay ahead with the latest Instagram marketing trends that are reshaping how brands connect with their audiences." },
  { title: "Building a Data-Driven Culture", category: "Strategy", image: blogAi, excerpt: "How organizations can foster a data-driven mindset to make better decisions and drive innovation at every level." },
  { title: "The Future of Remote Work Technology", category: "Technology", image: blogCloud, excerpt: "Exploring the tools and technologies that will define the next generation of remote and hybrid work environments." },
  { title: "7 Instagram Marketing Trends You Need to Know Right Now", category: "Trends", image: blogInstagram, excerpt: "From Reels to shopping integrations, discover the Instagram trends that are driving engagement and conversions in 2024." },
  { title: "Facebook Vs Instagram: Which Is Better for Your Business?", category: "Information", image: blogAi, excerpt: "A comprehensive comparison of both platforms to help you decide where to invest your marketing budget for maximum ROI." },
  { title: "What Role Does Geolocation Play on Instagram?", category: "Information", image: blogInstagram, excerpt: "Understanding how location-based features on Instagram can boost your local reach and engagement with targeted audiences." },
  { title: "Understanding Branding Archetypes", category: "Information", image: blogCloud, excerpt: "Learn how branding archetypes can shape your brand's personality and create deeper emotional connections with your audience." },
  { title: "Digital Transformation for SMEs", category: "Strategy", image: blogAi, excerpt: "A practical guide for small and medium enterprises looking to embrace digital transformation without overwhelming resources." },
  { title: "Content Marketing That Actually Converts", category: "Marketing", image: blogCloud, excerpt: "Move beyond vanity metrics and learn content marketing strategies that drive real business results and customer acquisition." },
];

const POSTS_PER_PAGE = 6;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const BlogPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Layout>
      <section className="relative py-24 bg-gradient-dark overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroAbout} alt="Blog" className="w-full h-full object-cover opacity-40" />
          
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.p {...fadeUp} className="text-sm uppercase tracking-[0.3em] text-primary mb-3 font-body">
            Insights & Articles
          </motion.p>
          <motion.h1 {...fadeUp} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl font-semibold text-heading mb-6">
            Our <span className="text-gradient-gold">Blog</span>
          </motion.h1>
          <motion.p {...fadeUp} transition={{ delay: 0.2 }} className="max-w-2xl mx-auto text-muted-foreground font-body text-lg">
            Thoughts, strategies, and insights to help you navigate the evolving business landscape.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-surface-elevated" ref={gridRef}>
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentPosts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group bg-card border border-border overflow-hidden hover:border-primary/30 hover:shadow-gold transition-all duration-500 hover:-translate-y-1"
                style={{ background: "var(--gradient-card)" }}
              >
                <div className="h-48 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                </div>
                <div className="p-6">
                  <span className="text-xs text-primary font-body uppercase tracking-widest">{post.category}</span>
                  <h3 className="font-display text-lg font-semibold mb-3 mt-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 font-body">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-sm text-primary font-medium font-body group-hover:gap-3 transition-all cursor-pointer">
                    Read More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-12">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => goToPage(currentPage - 1)}
                      className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <PaginationItem key={page}>
                      <PaginationLink
                        isActive={page === currentPage}
                        onClick={() => goToPage(page)}
                        className="cursor-pointer"
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext
                      onClick={() => goToPage(currentPage + 1)}
                      className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default BlogPage;
