"use client";

import { motion } from "framer-motion";
import FadeInView from "./fade-in-view";

const artworks = [
  {
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&h=1200&fit=crop&auto=format",
    alt: "Cinematic event setup with draped fabric",
    label: "Event Design",
    span: "col-span-1 md:col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=600&h=600&fit=crop&auto=format",
    alt: "Champagne celebration toast",
    label: "Celebrations",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1510076857177-7470076d4098?w=600&h=600&fit=crop&auto=format",
    alt: "Elegant wedding detail",
    label: "Wedding Details",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700&h=500&fit=crop&auto=format",
    alt: "Grand wedding reception",
    label: "Wedding Reception",
    span: "col-span-1 md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500&h=500&fit=crop&auto=format",
    alt: "Modern luxury interior",
    label: "Interior Design",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=500&h=500&fit=crop&auto=format",
    alt: "Wedding table setting",
    label: "Table Decor",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=500&fit=crop&auto=format",
    alt: "Elegant venue interior",
    label: "Venue Styling",
    span: "col-span-1 md:col-span-3",
  },
  {
    src: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=500&h=700&fit=crop&auto=format",
    alt: "Elegant living room interior",
    label: "Home Interiors",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=900&h=700&fit=crop&auto=format",
    alt: "Luxury interior finishes",
    label: "Premium Finishes",
    span: "col-span-1 md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=700&fit=crop&auto=format",
    alt: "Modern home with marble",
    label: "Modern Spaces",
    span: "",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export default function ArtGallery() {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <FadeInView>
          <div className="text-center mb-16">
            <motion.span
              className="text-primary text-sm font-medium tracking-widest uppercase"
              whileHover={{ letterSpacing: "0.2em" }}
            >
              Portfolio
            </motion.span>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold mt-3 mb-4">
              Art Gallery
            </h2>
            <p className="text-secondary text-lg max-w-2xl mx-auto">
              A curated collection of our finest work — where light, form, and
              emotion converge.
            </p>
            <div className="w-16 h-0.5 bg-primary mx-auto mt-6" />
          </div>
        </FadeInView>

        <div className="hidden md:block">
          <motion.div
            className="grid grid-cols-3 gap-4 auto-rows-[200px]"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {artworks.map((art, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className={`group relative rounded-xl overflow-hidden border border-border cursor-pointer ${art.span}`}
              >
                <img
                  src={art.src}
                  alt={art.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-5"
                  initial={{ y: 12, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="text-white text-sm font-medium drop-shadow-lg">
                    {art.label}
                  </span>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="md:hidden space-y-4">
          {artworks.map((art, i) => (
            <motion.div
              key={i}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <img
                src={art.src}
                alt={art.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <span className="text-white text-sm font-medium">
                  {art.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <FadeInView delay={0.3}>
          <p className="text-center text-muted text-sm mt-10">
            View our complete portfolio — contact us for a full showcase.
          </p>
        </FadeInView>
      </div>
    </section>
  );
}
