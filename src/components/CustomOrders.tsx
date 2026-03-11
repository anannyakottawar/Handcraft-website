import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { motion, useInView } from "framer-motion";
import * as THREE from "three";

const materials = ["Oak Wood", "Walnut", "Terracotta Clay", "Copper", "Linen Fabric"];
const sizes = ["Small", "Medium", "Large", "Custom"];
const patterns = ["Minimalist", "Geometric", "Organic", "Traditional", "Abstract"];

const materialColors: Record<string, string> = {
  "Oak Wood": "#c4a46c",
  "Walnut": "#5c3a1e",
  "Terracotta Clay": "#c1613d",
  "Copper": "#b87333",
  "Linen Fabric": "#d4c5a9",
};

const PreviewShape = ({ material, size }: { material: string; size: string }) => {
  const ref = useRef<THREE.Mesh>(null);
  const scaleMap: Record<string, number> = { Small: 0.8, Medium: 1, Large: 1.3, Custom: 1.1 };

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={ref} scale={scaleMap[size] || 1}>
        <torusGeometry args={[1, 0.4, 32, 48]} />
        <MeshDistortMaterial
          color={materialColors[material] || "#8B7355"}
          roughness={0.4}
          metalness={0.5}
          distort={0.12}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
};

const CustomOrders = () => {
  const [material, setMaterial] = useState(materials[0]);
  const [size, setSize] = useState(sizes[1]);
  const [pattern, setPattern] = useState(patterns[0]);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="custom" className="py-32 bg-grain">
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-sans tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Made For You
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-medium text-foreground">
            Custom <span className="italic text-gradient-gold">Orders</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* 3D Preview */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="aspect-square bg-gradient-to-br from-secondary to-muted rounded-lg overflow-hidden sticky top-24"
          >
            <Canvas camera={{ position: [0, 0, 4], fov: 45 }} gl={{ alpha: true }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[3, 3, 3]} intensity={0.8} color="#f5e6d3" />
              <pointLight position={[-2, 1, 3]} intensity={0.4} color="#d4a574" />
              <PreviewShape material={material} size={size} />
            </Canvas>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-background/80 backdrop-blur-sm rounded px-4 py-3">
                <p className="text-xs font-sans tracking-widest uppercase text-muted-foreground">
                  Preview: {material} · {size} · {pattern}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="space-y-8"
          >
            {/* Material */}
            <div>
              <label className="block text-sm font-sans tracking-widest uppercase text-muted-foreground mb-3">
                Material
              </label>
              <div className="flex flex-wrap gap-2">
                {materials.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMaterial(m)}
                    className={`px-4 py-2 text-sm font-sans transition-all duration-300 rounded-none ${
                      material === m
                        ? "bg-primary text-primary-foreground"
                        : "border border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <label className="block text-sm font-sans tracking-widest uppercase text-muted-foreground mb-3">
                Size
              </label>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-4 py-2 text-sm font-sans transition-all duration-300 rounded-none ${
                      size === s
                        ? "bg-primary text-primary-foreground"
                        : "border border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Pattern */}
            <div>
              <label className="block text-sm font-sans tracking-widest uppercase text-muted-foreground mb-3">
                Pattern
              </label>
              <div className="flex flex-wrap gap-2">
                {patterns.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPattern(p)}
                    className={`px-4 py-2 text-sm font-sans transition-all duration-300 rounded-none ${
                      pattern === p
                        ? "bg-primary text-primary-foreground"
                        : "border border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-sans tracking-widest uppercase text-muted-foreground mb-3">
                Special Requests
              </label>
              <textarea
                placeholder="Tell us about your vision..."
                className="w-full h-32 bg-card border border-border rounded-none px-4 py-3 text-sm font-sans text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </div>

            <button className="w-full px-8 py-4 bg-primary text-primary-foreground font-sans text-sm tracking-widest uppercase rounded-none hover:bg-primary/90 transition-all duration-300 hover:shadow-lg">
              Request Custom Order
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CustomOrders;
