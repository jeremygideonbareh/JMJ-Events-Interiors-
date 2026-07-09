"use client";

import { motion } from "framer-motion";
import FadeInView from "./fade-in-view";

const testimonials = [
  {
    name: "Ravi Kumar",
    text: "JMJ Events handled my daughter's wedding flawlessly. The decoration, catering, and coordination were all top-notch. Highly recommended!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    text: "We hired JMJ for our home interiors. The PVC marble sheets and false ceiling work was done beautifully. Great attention to detail.",
    rating: 5,
  },
  {
    name: "Anjali Reddy",
    text: "Professional event planners! They managed our corporate annual day event with perfection. Everything was well organized.",
    rating: 4,
  },
  {
    name: "Suresh Babu",
    text: "Excellent interior design work for our new office. The team understood our requirements perfectly and delivered on time.",
    rating: 5,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <FadeInView>
          <div className="text-center mb-16">
            <motion.span
              className="text-primary text-sm font-medium tracking-widest uppercase"
              whileHover={{ letterSpacing: "0.2em" }}
            >
              Testimonials
            </motion.span>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold mt-3 mb-4">
              What Our Clients Say
            </h2>
            <div className="w-16 h-0.5 bg-primary mx-auto" />
          </div>
        </FadeInView>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="rounded-xl border border-border bg-background p-6"
              whileHover={{
                y: -4,
                boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
                borderColor: "rgba(201,169,110,0.3)",
              }}
            >
              <motion.div
                className="flex gap-1 mb-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {[...Array(5)].map((_, i) => (
                  <motion.svg
                    key={i}
                    className={`h-4 w-4 ${i < item.rating ? "text-primary" : "text-border"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.08 }}
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </motion.div>
              <p className="text-secondary text-sm leading-relaxed mb-4 italic">
                &ldquo;{item.text}&rdquo;
              </p>
              <p className="text-sm font-semibold">{item.name}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
