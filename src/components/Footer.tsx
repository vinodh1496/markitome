import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import logoImg from "@/assets/logo-markitome.png";

const Footer = () => {
  return (
    <footer className="py-12 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          <div className="md:col-span-2">
            <Link to="/">
              <img src={logoImg} alt="Markitome" className="h-14 w-auto mb-4 brightness-0 invert" />
            </Link>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed font-body">
              A growth accelerator empowering businesses through management
              consulting, branding & marketing, and cloud & IT services.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-2 text-sm text-white/70 font-body">
              <li><Link to="/what-we-do" className="hover:text-white transition-colors">Operational Efficiency</Link></li>
              <li><Link to="/what-we-do" className="hover:text-white transition-colors">HR & Productivity</Link></li>
              <li><Link to="/what-we-do" className="hover:text-white transition-colors">Marketing Strategy</Link></li>
              <li><Link to="/what-we-do" className="hover:text-white transition-colors">Brand Positioning</Link></li>
              <li><Link to="/what-we-do" className="hover:text-white transition-colors">Cloud & IT</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2 text-sm text-white/70 font-body">
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/team" className="hover:text-white transition-colors">Team</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/cloud" className="hover:text-white transition-colors">Cloud</Link></li>
            </ul>
          </div>
        </div>
        <Separator className="bg-white/20" />
        <p className="text-xs text-white/50 text-center mt-6 font-body">
          © {new Date().getFullYear()} Markitome. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
