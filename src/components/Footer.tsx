import { Phone, MapPin } from "lucide-react";
const services = [
  "Roof Removal",
  "Re-Roofing",
  "Flat Roof",
  "Slate Roof",
  "Chimney",
  "Siding",
  "Carpentry",
  "Additions",
  "Dormers",
  "Gutters Installation",
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-gradient-brand text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <div className="mb-4">
              <img
                src="/logo.png"
                alt="Gutama Home Improvement Logo"
                width={180}
                height={60}
                className="h-14 w-auto"
              />
            </div>

            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Gutama Home Improvement provides trusted roofing and construction
              services throughout New Jersey. Fully licensed, insured, and
              committed to delivering lasting quality and craftsmanship.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-4 uppercase tracking-wider">
              Services
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-primary-foreground/80">
              {services.map((s) => (
                <li
                  key={s}
                  className="hover:text-accent transition-colors cursor-pointer"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-4 uppercase tracking-wider">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href="tel:9738205130"
                className="flex items-center gap-2 text-primary-foreground/90 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4 text-accent" />
                973-820-5130
              </a>
              <a
                href="tel:9733424134"
                className="flex items-center gap-2 text-primary-foreground/90 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4 text-accent" />
                973-342-4134
              </a>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <MapPin className="w-4 h-4 text-accent" />
                New Jersey, USA
              </div>
            </div>

            <a
              href="tel:9738205130"
              className="inline-block mt-6 bg-accent text-accent-foreground font-heading text-sm uppercase tracking-wider px-6 py-3 rounded-lg font-bold hover:brightness-110 transition-all"
            >
              Call for Free Estimate
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-6 text-center text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Gutama Home Improvement. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;