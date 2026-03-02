import { motion } from "framer-motion";
import { Phone, AlertTriangle } from "lucide-react";
import heroImg from "@/assets/hero-roof.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />

      <div className="relative z-10 container mx-auto px-4 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Emergency badge */}
          <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-heading text-xs sm:text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-6 font-bold">
            <AlertTriangle className="w-4 h-4" />
            24/7 Emergency Repair
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold text-primary-foreground leading-tight max-w-4xl mx-auto">
            Gutama Home Improvement <br className="hidden sm:block" />
            Roofing &amp; Construction Experts
          </h1>

          <p className="mt-6 text-primary-foreground/80 text-lg sm:text-xl max-w-2xl mx-auto font-body">
            Gutama Home Improvement has been trusted by homeowners across New Jersey for over 20 years. 
            Licensed, insured, and committed to delivering exceptional craftsmanship.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:9738205130"
              className="bg-accent text-accent-foreground font-heading text-base uppercase tracking-wider px-8 py-4 rounded-lg font-bold hover:brightness-110 transition-all shadow-cta flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <button
              onClick={() =>
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
              }
              className="border-2 border-primary-foreground/40 text-primary-foreground font-heading text-base uppercase tracking-wider px-8 py-4 rounded-lg hover:bg-primary-foreground/10 transition-all"
            >
              Our Services
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 80V30C240 60 480 0 720 30C960 60 1200 0 1440 30V80H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;