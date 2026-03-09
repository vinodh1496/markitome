import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const rotatingWords = [
  "Innovative Strategies",
  "Management Consulting",
  "Branding & Marketing",
  "Cloud & IT Services",
];

const HeroSection = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center"
    >
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[rgba(74,74,74,0.3)]" />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-semibold leading-tight mb-4 text-white"
        >
          Accelerating Growth Through
        </motion.h1>

        <div className="h-16 sm:h-20 md:h-24 flex items-center justify-center overflow-hidden">
          <motion.span
            key={wordIndex}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-4xl md:text-6xl font-normal text-gradient-gold"
          >
            {rotatingWords[wordIndex]}
          </motion.span>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="max-w-2xl mx-auto text-base md:text-lg text-white/80 mt-6 mb-10 font-body"
        >
          At Markitome, we empower businesses to navigate challenges and seize
          opportunities to achieve extraordinary results.
        </motion.p>
      </div>
    </section>
  );
};

export default HeroSection;
