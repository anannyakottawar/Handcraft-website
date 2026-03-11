import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const processSteps = [
  {
    step: "01",
    title: "Material Selection",
    description: "Each project begins with sourcing the finest raw materials — hand-picked for quality, texture, and sustainability.",
    detail: "Wood aged 3+ years, ethically harvested clay, organic fibers",
    icon: "🌿",
  },
  {
    step: "02",
    title: "Design & Blueprint",
    description: "Our artisans sketch every piece by hand, honoring traditional proportions while embracing modern elegance.",
    detail: "Hand-drawn blueprints, golden ratio compositions",
    icon: "📐",
  },
  {
    step: "03",
    title: "Handcrafting",
    description: "Hours of meticulous work. Each cut, stitch, and mold carries decades of practiced skill and intuition.",
    detail: "40-120 hours per piece, traditional tools only",
    icon: "🤲",
  },
  {
    step: "04",
    title: "Finishing & Quality",
    description: "Natural oils, hand-polishing, and quality inspection ensure every piece meets our exacting standards.",
    detail: "Natural beeswax finish, triple quality check",
    icon: "✨",
  },
];

const CraftingProcess = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-32 bg-secondary/30 bg-grain">
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-sans tracking-[0.3em] uppercase text-muted-foreground mb-4">
            The Journey
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6">
            How It's <span className="italic text-gradient-gold">Made</span>
          </h2>
          <p className="font-serif text-xl text-muted-foreground max-w-2xl mx-auto">
            Every masterpiece follows a sacred process — unhurried, intentional, and full of soul.
          </p>
        </motion.div>

        <div className="space-y-0">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7 }}
              className="group relative"
            >
              <div className="flex items-stretch border-b border-border/50 py-12 md:py-16 gap-6 md:gap-12">
                {/* Step number */}
                <div className="flex-shrink-0 w-16 md:w-24">
                  <span className="font-display text-4xl md:text-6xl font-light text-border group-hover:text-primary transition-colors duration-500">
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{step.icon}</span>
                    <h3 className="font-display text-2xl md:text-3xl font-medium text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <p className="font-serif text-lg text-muted-foreground leading-relaxed mb-2 max-w-2xl">
                    {step.description}
                  </p>
                  <p className="text-xs font-sans tracking-widest uppercase text-primary/70">
                    {step.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CraftingProcess;
