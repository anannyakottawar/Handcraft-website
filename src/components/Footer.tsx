import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer id="footer" className="py-20 border-t border-border bg-grain">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-display text-3xl font-semibold text-foreground mb-4">
              Artisána
            </h3>
            <p className="font-serif text-base text-muted-foreground leading-relaxed max-w-sm mb-6">
              Where centuries-old traditions meet modern artistry. Every piece crafted with purpose, every purchase supporting artisan communities worldwide.
            </p>
            <div className="flex gap-4">
              {["Instagram", "Pinterest", "Facebook"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs font-sans tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-sans tracking-[0.3em] uppercase text-foreground mb-6">
              Explore
            </h4>
            <ul className="space-y-3">
              {["Collection", "Artisans", "Custom Orders", "Our Story", "Process"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-serif text-base text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-sans tracking-[0.3em] uppercase text-foreground mb-6">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="font-serif text-base text-muted-foreground">
                hello@artisana.studio
              </li>
              <li className="font-serif text-base text-muted-foreground">
                +1 (555) 234-5678
              </li>
              <li className="font-serif text-base text-muted-foreground">
                123 Artisan Quarter<br />
                Brooklyn, NY 11201
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans text-muted-foreground">
            © 2026 Artisána Studio. All rights reserved.
          </p>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="text-2xl opacity-30"
          >
            ✦
          </motion.div>
          <div className="flex gap-6">
            <a href="#" className="text-xs font-sans text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs font-sans text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
