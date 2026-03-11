import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const artisans = [
  {
    name: "Kenji Yamamoto",
    craft: "Woodworking",
    years: 32,
    bio: "A third-generation woodworker from Kyoto, Kenji transforms raw timber into living sculptures using traditional Japanese joinery.",
    emoji: "🪵",
  },
  {
    name: "Amara Osei",
    craft: "Pottery & Ceramics",
    years: 18,
    bio: "Drawing from West African traditions, Amara creates vessels that bridge ancient techniques with contemporary form.",
    emoji: "🏺",
  },
  {
    name: "Elena Vasquez",
    craft: "Textile Art",
    years: 25,
    bio: "Elena's handwoven textiles carry stories of Mexican heritage — each thread dyed with plants from her family's garden.",
    emoji: "🧶",
  },
  {
    name: "Mikhail Petrov",
    craft: "Metalwork",
    years: 20,
    bio: "A master blacksmith who forges copper and iron into functional art, inspired by centuries of Eastern European craft tradition.",
    emoji: "⚒️",
  },
];

const ArtisanSpotlight = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="artisans" className="py-32 bg-grain">
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-sans tracking-[0.3em] uppercase text-muted-foreground mb-4">
            The Makers
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6">
            Meet Our <span className="italic text-gradient-gold">Artisans</span>
          </h2>
          <p className="font-serif text-xl text-muted-foreground max-w-2xl mx-auto">
            The hands behind every creation. Masters of their craft, custodians of tradition.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {artisans.map((artisan, i) => (
            <motion.div
              key={artisan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7 }}
              className="group relative bg-card rounded-lg overflow-hidden border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-xl"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Avatar placeholder */}
                <div className="sm:w-48 h-48 sm:h-auto bg-gradient-to-br from-secondary to-muted flex items-center justify-center flex-shrink-0">
                  <span className="text-7xl group-hover:scale-110 transition-transform duration-500">
                    {artisan.emoji}
                  </span>
                </div>

                {/* Info */}
                <div className="p-6 flex-1">
                  <div className="flex items-baseline gap-3 mb-2">
                    <h3 className="font-display text-2xl font-medium text-foreground">
                      {artisan.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-sans tracking-widest uppercase text-primary">
                      {artisan.craft}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span className="text-xs font-sans text-muted-foreground">
                      {artisan.years} years
                    </span>
                  </div>
                  <p className="font-serif text-base text-muted-foreground leading-relaxed">
                    {artisan.bio}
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

export default ArtisanSpotlight;
