import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { motion, useInView } from "framer-motion";
import * as THREE from "three";

const categories = ["All", "Wood", "Clay", "Fabric", "Metal", "Custom Orders"];

const products = [
  { id: 1, name: "Hand-Carved Oak Bowl", category: "Wood", price: "$185", description: "Sculpted from century-old oak", shape: "torus" as const },
  { id: 2, name: "Raku Fired Vase", category: "Clay", price: "$240", description: "Ancient Japanese firing technique", shape: "sphere" as const },
  { id: 3, name: "Handwoven Silk Tapestry", category: "Fabric", price: "$420", description: "Traditional loom-woven art", shape: "box" as const },
  { id: 4, name: "Forged Copper Lantern", category: "Metal", price: "$310", description: "Hand-hammered pure copper", shape: "octahedron" as const },
  { id: 5, name: "Walnut Serving Board", category: "Wood", price: "$145", description: "Natural edge black walnut", shape: "cylinder" as const },
  { id: 6, name: "Terracotta Planter", category: "Clay", price: "$95", description: "Earth-toned hand-thrown pot", shape: "cone" as const },
];

type ShapeType = "torus" | "sphere" | "box" | "octahedron" | "cylinder" | "cone";

const ProductShape = ({ shape, hovered }: { shape: ShapeType; hovered: boolean }) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
    }
  });

  const geometryMap: Record<ShapeType, JSX.Element> = {
    torus: <torusGeometry args={[1, 0.4, 32, 48]} />,
    sphere: <sphereGeometry args={[1, 32, 32]} />,
    box: <boxGeometry args={[1.4, 1.4, 1.4]} />,
    octahedron: <octahedronGeometry args={[1.2]} />,
    cylinder: <cylinderGeometry args={[0.8, 1, 1.4, 32]} />,
    cone: <coneGeometry args={[1, 1.6, 32]} />,
  };

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
      <mesh ref={ref} scale={hovered ? 1.1 : 1}>
        {geometryMap[shape]}
        <MeshDistortMaterial
          color={hovered ? "#d4a574" : "#8B7355"}
          roughness={0.4}
          metalness={0.5}
          distort={hovered ? 0.2 : 0.1}
          speed={2}
        />
      </mesh>
    </Float>
  );
};

const ProductCard = ({ product }: { product: typeof products[0] }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group cursor-pointer"
    >
      <div className="aspect-square bg-gradient-to-br from-secondary to-muted rounded-lg overflow-hidden mb-4 relative">
        <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }} gl={{ alpha: true }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[3, 3, 3]} intensity={0.8} color="#f5e6d3" />
          <pointLight position={[-2, 1, 3]} intensity={0.4} color="#d4a574" />
          <ProductShape shape={product.shape} hovered={hovered} />
        </Canvas>
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-500" />
      </div>
      <div>
        <p className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mb-1">
          {product.category}
        </p>
        <h3 className="font-display text-xl font-medium text-foreground mb-1">
          {product.name}
        </h3>
        <p className="font-serif text-sm text-muted-foreground mb-2">{product.description}</p>
        <p className="font-sans text-lg font-medium text-primary">{product.price}</p>
      </div>
    </motion.div>
  );
};

const ProductShowcase = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filtered = activeCategory === "All"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-32 bg-secondary/30 bg-grain">
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-sans tracking-[0.3em] uppercase text-muted-foreground mb-4">
            The Collection
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-medium text-foreground">
            Handcrafted <span className="italic text-gradient-gold">Treasures</span>
          </h2>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 text-xs font-sans tracking-widest uppercase transition-all duration-300 rounded-none ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-transparent text-muted-foreground hover:text-foreground border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
