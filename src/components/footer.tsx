"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-foreground text-zinc-400 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-[family-name:var(--font-playfair)] text-white text-lg font-bold mb-3">
              JMJ <span className="text-primary">Events & Interiors</span>
            </h3>
            <p className="text-sm leading-relaxed">
              Transforming spaces and creating memorable events in Bangalore
              since 2007.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {["About", "Services", "Gallery", "Contact"].map((item) => (
                <li key={item}>
                  <motion.a
                    href={`#${item.toLowerCase()}`}
                    className="inline-block hover:text-primary transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <motion.a
                  href="tel:+917892645796"
                  className="inline-block hover:text-primary transition-colors"
                  whileHover={{ x: 4 }}
                >
                  +91 7892645796
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="https://www.instagram.com/jmj_events22/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:text-primary transition-colors"
                  whileHover={{ x: 4 }}
                >
                  Instagram
                </motion.a>
              </li>
              <li className="text-zinc-500">
                Agara Main Rd, Thathaguni, Bengaluru
              </li>
            </ul>
          </motion.div>
        </div>
        <motion.div
          className="border-t border-zinc-800 pt-6 text-center text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          &copy; {new Date().getFullYear()} JMJ Events & Interiors. All rights
          reserved.
        </motion.div>
      </div>
    </footer>
  );
}
