import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    title: "Raw Materials",
    description: "Hand-selected from nature — sustainably sourced wood, clay, natural fibers, and metals from artisan communities.",
    icon: "🌿",
  },
  {
    title: "The Craft",
    description: "Generations of knowledge flow through each movement. Every chisel strike, every weave, every brushstroke carries heritage.",
    icon: "🤲",
  },
  {
    title: "Finished Art",
    description: "A piece that breathes life. Not manufactured — born. Each imperfection is a signature of the human hand.",
    icon: "✨",
  },
];

const StorySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" className="py-32 relative bg-grain">
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <p className="text-sm font-sans tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Heritage
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6">
            The Story of <span className="italic text-gradient-gold">Craft</span>
          </h2>
          <p className="font-serif text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From the earth to your hands — a journey of patience, love, and centuries-old wisdom passed down through generations.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-24 md:space-y-32">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.2, duration: 0.8 }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${i % 2 === 1 ? "md:text-left" : "md:text-right"}`}>
                  <div className="text-6xl mb-4">{step.icon}</div>
                  <h3 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-4">
                    {step.title}
                  </h3>
                  <p className="font-serif text-lg text-muted-foreground leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg flex-shrink-0" />

                {/* Visual placeholder */}
                <div className="flex-1">
                  <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-secondary to-muted overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/10 group-hover:from-primary/10 group-hover:to-accent/20 transition-all duration-700" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-8xl opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                        {step.icon}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
