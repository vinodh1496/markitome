import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Cloud, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import logoImg from "@/assets/logo-markitome.png";

const utilityLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Team", to: "/team" },
  { label: "Contact Us", to: "/contact-us" },
];

const mainLinks = [
  { label: "Who We Serve", to: "/who-we-serve" },
  { label: "What We Do", to: "/what-we-do" },
  { label: "Industry Solutions", to: "#", comingSoon: true },
  { label: "Blog", to: "/blog" },
  { label: "Case Studies", to: "#", comingSoon: true },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { theme, setTheme } = useTheme();

  const isActive = (to: string) => location.pathname === to;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Top utility bar */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-6 py-2 flex items-center justify-between">
          <div className="hidden md:flex items-center gap-6">
            {utilityLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={`text-sm font-normal transition-colors duration-300 font-body ${
                  isActive(link.to)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link
              to="/cloud"
              className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold bg-gradient-gold text-primary-foreground rounded-md hover:bg-light-blue transition-all font-body"
            >
              <Cloud className="w-3.5 h-3.5" />
              Cloud
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src={logoImg} alt="Markitome" className="h-14 md:h-16 w-auto dark:brightness-0 dark:invert" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {mainLinks.map((link) => (
              <div key={link.label} className="relative">
                {link.comingSoon ? (
                  <span className="text-base font-normal text-muted-foreground/50 cursor-default font-body flex items-center gap-1.5">
                    {link.label}
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary font-semibold">
                      Soon
                    </span>
                  </span>
                ) : (
                  <Link
                    to={link.to}
                    className={`text-base font-normal transition-colors duration-300 font-body ${
                      isActive(link.to)
                        ? "text-primary"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-b border-border overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-body mt-1">
                Quick Links
              </p>
              {utilityLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm font-medium transition-colors font-body ${
                    isActive(link.to) ? "text-primary" : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <div className="h-px bg-border my-2" />
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-body">
                Explore
              </p>
              {mainLinks.map((link) =>
                link.comingSoon ? (
                  <span
                    key={link.label}
                    className="text-sm font-medium text-muted-foreground/40 font-body flex items-center gap-2"
                  >
                    {link.label}
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary">
                      Soon
                    </span>
                  </span>
                ) : (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={`text-sm font-medium transition-colors font-body ${
                      isActive(link.to) ? "text-primary" : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}

              <div className="h-px bg-border my-2" />
              <div className="flex items-center justify-between">
                <Link
                  to="/cloud"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-gradient-gold text-primary-foreground rounded-md text-center font-body"
                >
                  <Cloud className="w-4 h-4" />
                  Cloud
                </Link>
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Toggle theme"
                >
                  {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
