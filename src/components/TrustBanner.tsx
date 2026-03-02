import { motion } from "framer-motion";
import { Award, ShieldCheck, BadgeCheck } from "lucide-react";

const items = [
  { icon: Award, label: "Quality Work", desc: "Guaranteed craftsmanship" },
  { icon: BadgeCheck, label: "Licensed", desc: "Fully certified professionals" },
  { icon: ShieldCheck, label: "Fully Insured", desc: "Complete liability coverage" },
];

const TrustBanner = () => {
  return (
    <section className="relative -mt-1 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-8">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="flex items-center gap-4 bg-card rounded-xl p-6 shadow-card border border-border"
            >
              <div className="w-14 h-14 rounded-lg bg-gradient-brand flex items-center justify-center shrink-0">
                <item.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground">{item.label}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBanner;
