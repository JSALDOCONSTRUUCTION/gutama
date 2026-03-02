import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = ["Home", "Services", "Gallery", "Blog", "Contact"];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-3 px-4 lg:px-8">
        
        {/* Logo Image */}
        <div className="flex items-center">
          <img
            src="/logo2.png"
            alt="Gutama Home Improvement Logo"
            width={200}
            height={80}
           
            className="h-16 w-auto"
          />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="font-heading text-sm uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Phone numbers & CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex flex-col items-end text-xs">
            <a href="tel:9738205130" className="flex items-center gap-1 text-foreground hover:text-primary transition-colors">
              <Phone className="w-3 h-3 text-accent" />
              <span className="font-semibold">973-820-5130</span>
            </a>
            <a href="tel:9733424134" className="flex items-center gap-1 text-foreground hover:text-primary transition-colors">
              <Phone className="w-3 h-3 text-accent" />
              <span className="font-semibold">973-342-4134</span>
            </a>
          </div>
          <a
            href="tel:9738205130"
            className="bg-gradient-brand text-primary-foreground font-heading text-sm uppercase tracking-wider px-5 py-2.5 rounded-lg shadow-cta hover:opacity-90 transition-opacity"
          >
            Get an Estimate
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-background border-b border-border"
          >
            <div className="px-4 pb-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="font-heading text-sm uppercase tracking-wider text-foreground py-2 text-left"
                >
                  {link}
                </button>
              ))}

              <div className="flex flex-col gap-1 text-sm pt-2 border-t border-border">
                <a href="tel:9738205130" className="flex items-center gap-2 text-foreground">
                  <Phone className="w-4 h-4 text-accent" /> 973-820-5130
                </a>
                <a href="tel:9733424134" className="flex items-center gap-2 text-foreground">
                  <Phone className="w-4 h-4 text-accent" /> 973-342-4134
                </a>
              </div>

              <a
                href="tel:9738205130"
                className="bg-gradient-brand text-primary-foreground font-heading text-sm uppercase tracking-wider px-5 py-3 rounded-lg text-center shadow-cta"
              >
                Get an Estimate
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;