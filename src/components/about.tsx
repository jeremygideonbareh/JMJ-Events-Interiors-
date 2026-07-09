"use client";

import { motion } from "framer-motion";
import FadeInView from "./fade-in-view";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <FadeInView>
          <div className="text-center mb-16">
            <motion.span
              className="text-primary text-sm font-medium tracking-widest uppercase"
              whileHover={{ letterSpacing: "0.2em" }}
            >
              About Us
            </motion.span>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold mt-3 mb-4">
              Your Vision, Our Expertise
            </h2>
            <motion.div className="w-16 h-0.5 bg-primary mx-auto" />
          </div>
        </FadeInView>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <FadeInView direction="left" className="space-y-5">
            <p className="text-lg text-secondary leading-relaxed">
              At <strong>JMJ Events & Interiors</strong>, we believe every event
              deserves to be extraordinary and every space should tell a story.
              Based in <strong>Thathaguni, Bangalore</strong>, we specialize in
              end-to-end event management and bespoke interior design solutions.
            </p>
            <p className="text-lg text-secondary leading-relaxed">
              From intimate weddings and grand celebrations to complete home and
              office interiors, our dedicated team of professionals handles every
              detail with creativity, precision, and passion.
            </p>
            <p className="text-lg text-secondary leading-relaxed">
              With years of experience and a commitment to excellence, we turn
              your dreams into reality — on time, within budget, and beyond
              expectations.
            </p>
          </FadeInView>

          <FadeInView direction="right" delay={0.2}>
            <motion.div
              className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/10 flex items-center justify-center p-8"
              whileHover={{ scale: 1.02, borderColor: "rgba(201,169,110,0.3)" }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center">
                <motion.div
                  className="text-6xl font-[family-name:var(--font-playfair)] text-primary font-bold"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  4.6
                </motion.div>
                <div className="flex justify-center gap-1 my-2">
                  {[...Array(5)].map((_, i) => (
                    <motion.svg
                      key={i}
                      className={`h-5 w-5 ${i < 4 ? "text-primary" : "text-border"}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </motion.svg>
                  ))}
                </div>
                <p className="text-muted text-sm">
                  Rated by 6+ clients on JustDial
                </p>
              </div>
            </motion.div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
