import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Leaf, Recycle, Heart } from "lucide-react";

const values = [
  {
    icon: Leaf,
    title: "Eco-Friendly Materials",
    description: "Every material is responsibly sourced — sustainably harvested wood, natural clay, organic fibers, and recycled metals.",
    detail: "100% natural finishes, zero synthetic chemicals",
  },
  {
    icon: Recycle,
    title: "Zero-Waste Process",
    description: "Our workshops operate on a zero-waste principle. Wood shavings become mulch, clay scraps are re-processed, fabric offcuts are woven into new designs.",
    detail: "97% waste diversion rate across all studios",
  },
  {
    icon: Heart,
    title: "Ethical Sourcing",
    description: "Fair wages, safe working conditions, and respect for every artisan. We partner directly with craft communities worldwide.",
    detail: "Direct trade with 40+ artisan cooperatives",
  },
];

const Sustainability = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 bg-secondary/30 bg-grain relative overflow-hidden">
      {/* Floating nature elements */}
      <div className="absolute top-20 right-10 text-6xl opacity-10 animate-float">🍃</div>
      <div className="absolute bottom-32 left-16 text-5xl opacity-10 animate-float" style={{ animationDelay: "2s" }}>🌿</div>
      <div className="absolute top-1/2 right-1/4 text-4xl opacity-10 animate-float" style={{ animationDelay: "4s" }}>🌱</div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-sans tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Promise
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6">
            Sustainability & <span className="italic text-gradient-gold">Values</span>
          </h2>
          <p className="font-serif text-xl text-muted-foreground max-w-2xl mx-auto">
            Craft that honors the earth. Every decision we make is guided by respect for nature and the hands that shape it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7 }}
              className="group bg-card border border-border rounded-lg p-8 hover:border-primary/30 hover:shadow-xl transition-all duration-500 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-500">
                <value.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-medium text-foreground mb-4">
                {value.title}
              </h3>
              <p className="font-serif text-base text-muted-foreground leading-relaxed mb-4">
                {value.description}
              </p>
              <p className="text-xs font-sans tracking-widest uppercase text-primary/70">
                {value.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sustainability;
