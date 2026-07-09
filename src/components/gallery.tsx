"use client";

import { motion } from "framer-motion";
import FadeInView from "./fade-in-view";

const images = [
  {
    label: "Wedding Decor",
    gradient: "from-rose-400/30 to-amber-400/30",
  },
  {
    label: "Interior Design",
    gradient: "from-blue-400/30 to-teal-400/30",
  },
  {
    label: "Event Setup",
    gradient: "from-purple-400/30 to-pink-400/30",
  },
  {
    label: "Home Interiors",
    gradient: "from-green-400/30 to-emerald-400/30",
  },
  {
    label: "False Ceiling",
    gradient: "from-zinc-400/30 to-stone-400/30",
  },
  {
    label: "PVC Marble Sheets",
    gradient: "from-orange-400/30 to-yellow-400/30",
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
              className={`group relative aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br ${item.gradient} border border-border cursor-pointer`}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.svg
                  className="h-12 w-12 text-primary/40"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </motion.svg>
              </div>
              <motion.div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4"
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-white text-sm font-medium">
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
