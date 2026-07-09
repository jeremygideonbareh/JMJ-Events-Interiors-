"use client";

import { motion } from "framer-motion";
import FadeInView from "./fade-in-view";

const images = [
  {
    label: "Wedding Decor",
    src: "https://images.unsplash.com/photo-1519741497674-611481863540?w=800&h=600&fit=crop&auto=format",
    alt: "Cinematic wedding reception with elegant table settings",
  },
  {
    label: "Interior Design",
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop&auto=format",
    alt: "Modern luxury living room interior design",
  },
  {
    label: "Event Setup",
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop&auto=format",
    alt: "Professional event setup with draped fabric and lighting",
  },
  {
    label: "Home Interiors",
    src: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&h=600&fit=crop&auto=format",
    alt: "Elegant home interior with natural light",
  },
  {
    label: "False Ceiling",
    src: "https://images.unsplash.com/photo-1616137466211-f2f5e80a7d28?w=800&h=600&fit=crop&auto=format",
    alt: "Modern false ceiling and architectural lighting",
  },
  {
    label: "Premium Finishes",
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&auto=format",
    alt: "Premium marble and wood finish interior",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <FadeInView>
          <div className="text-center mb-16">
            <motion.span
              className="text-primary text-sm font-medium tracking-widest uppercase"
              whileHover={{ letterSpacing: "0.2em" }}
            >
              Our Work
            </motion.span>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold mt-3 mb-4">
              Gallery
            </h2>
            <p className="text-secondary text-lg max-w-2xl mx-auto">
              A glimpse into the events we&apos;ve created and spaces we&apos;ve
              transformed.
            </p>
            <div className="w-16 h-0.5 bg-primary mx-auto mt-6" />
          </div>
        </FadeInView>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {images.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-border cursor-pointer"
              whileHover={{ scale: 1.03, zIndex: 10 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
              <motion.div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4"
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-white text-sm font-medium drop-shadow-lg">
                  {item.label}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <FadeInView delay={0.3}>
          <p className="text-center text-muted text-sm mt-8">
            Contact us to see our full portfolio of completed projects.
          </p>
        </FadeInView>
      </div>
    </section>
  );
}
