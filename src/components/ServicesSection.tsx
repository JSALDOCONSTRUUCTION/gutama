import { motion } from "framer-motion";
import {
  Home, Layers, Square, Grid3X3, Flame, PanelLeft,
  Hammer, PlusSquare, TriangleRight, Droplets,
} from "lucide-react";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";
import gallery9 from "@/assets/gallery-9.jpg";
import gallery10 from "@/assets/gallery-10.jpg";

const services = [
  { icon: Home, name: "Roof Removal", img: gallery8 },
  { icon: Layers, name: "Re-Roofing", img: gallery1 },
  { icon: Square, name: "Flat Roof", img: gallery5 },
  { icon: Grid3X3, name: "Slate Roof", img: gallery2 },
  { icon: Flame, name: "Chimney", img: gallery4 },
  { icon: PanelLeft, name: "Siding", img: gallery3 },
  { icon: Hammer, name: "Carpentry", img: gallery9 },
  { icon: PlusSquare, name: "Additions", img: gallery6 },
  { icon: TriangleRight, name: "Dormers", img: gallery10 },
  { icon: Droplets, name: "Gutters Installation", img: gallery7 },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-primary font-bold">What We Do</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-2">
            Our Services
          </h2>
          <div className="w-16 h-1 bg-gradient-brand mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="group relative overflow-hidden rounded-xl shadow-card hover:shadow-card-hover transition-shadow duration-300 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={svc.img}
                  alt={svc.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent flex flex-col justify-end p-4">
                <div className="flex items-center gap-2">
                  <svc.icon className="w-5 h-5 text-accent shrink-0" />
                  <span className="font-heading text-sm md:text-base font-bold text-primary-foreground">{svc.name}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
