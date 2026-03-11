import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "Portland, OR",
    quote: "The hand-carved bowl I received is nothing short of extraordinary. You can feel the artisan's soul in every curve and grain. It's become the centerpiece of our home.",
    rating: 5,
  },
  {
    name: "David Chen",
    location: "San Francisco, CA",
    quote: "I ordered a custom copper lantern as a wedding gift. The craftsmanship exceeded every expectation. The recipient was moved to tears. Art doesn't get more meaningful than this.",
    rating: 5,
  },
  {
    name: "Isabelle Moreau",
    location: "Paris, France",
    quote: "In a world of mass production, finding genuine handcraft felt impossible — until Artisána. My silk tapestry carries stories I can feel in its threads.",
    rating: 5,
  },
  {
    name: "Raj Patel",
    location: "London, UK",
    quote: "The terracotta planter arrived beautifully packaged with a handwritten note from the artisan. Every detail matters here. You're not buying a product — you're investing in heritage.",
    rating: 5,
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 bg-grain">
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-sans tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Testimonials
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6">
            Words from <span className="italic text-gradient-gold">Our Community</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.7 }}
              className="group bg-card border border-border rounded-lg p-8 hover:border-primary/30 hover:shadow-xl transition-all duration-500"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              <blockquote className="font-serif text-lg text-foreground leading-relaxed mb-6 italic">
                "{t.quote}"
              </blockquote>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="font-display text-sm font-semibold text-primary">
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-sans font-medium text-foreground">{t.name}</p>
                  <p className="text-xs font-sans text-muted-foreground">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
