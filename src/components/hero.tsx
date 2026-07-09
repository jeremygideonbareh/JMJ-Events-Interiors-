"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export default function Hero() {
  const [bgLoaded, setBgLoaded] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-zinc-950">
        <AnimatePresence>
          {!bgLoaded && (
            <motion.div
              className="absolute inset-0 bg-zinc-900"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#1a1a1a_0%,_#2a2418_50%,_#1a1a1a_100%)]" />
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="space-y-4 w-64">
                  <div className="h-4 w-48 mx-auto rounded-full bg-zinc-800 animate-pulse" />
                  <div className="h-12 w-56 mx-auto rounded bg-zinc-800 animate-pulse" />
                  <div className="h-4 w-40 mx-auto rounded bg-zinc-800 animate-pulse" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.img
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1920&h=1080&fit=crop&auto=format"
          alt="Cinematic event setup with draped fabric and warm lighting"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{
            opacity: bgLoaded ? 0.6 : 0,
            scale: bgLoaded ? 1 : 1.1,
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          onLoad={() => setBgLoaded(true)}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />

      <motion.div
        className="relative z-10 px-6 text-center max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={bgLoaded ? "visible" : "hidden"}
      >
        <motion.div
          variants={itemVariants}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-black/40 backdrop-blur-sm px-4 py-1.5 text-sm text-primary"
          whileHover={{ scale: 1.05 }}
        >
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          Bangalore-based | Since 2007
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 leading-[1.1] drop-shadow-lg"
        >
          JMJ
          <span className="text-primary block sm:inline">
            {" "}Events & Interiors
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-zinc-200 max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-md"
        >
          Crafting unforgettable events and transforming spaces with style and
          precision. From weddings to interiors — we bring your vision to life.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="tel:+917892645796"
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-white shadow-lg shadow-primary/25"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 25px -5px rgba(201, 169, 110, 0.4)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            Call Now: +91 7892645796
          </motion.a>
          <motion.a
            href="#contact"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 text-sm font-medium text-white"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.2)" }}
            whileTap={{ scale: 0.98 }}
          >
            Get a Quote
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          className="h-6 w-6 text-primary/80"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </section>
  );
}
