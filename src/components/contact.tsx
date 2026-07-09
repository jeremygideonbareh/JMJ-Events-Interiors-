"use client";

import { motion } from "framer-motion";
import FadeInView from "./fade-in-view";

const contactItems = [
  {
    icon: (
      <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "Phone / WhatsApp",
    content: (
      <>
        <a
          href="tel:+917892645796"
          className="text-primary hover:text-primary-dark transition-colors"
        >
          +91 7892645796
        </a>
        <p className="text-muted text-sm mt-1">
          (Chethan — Event & Interior Specialist)
        </p>
      </>
    ),
  },
  {
    icon: (
      <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Address",
    content: (
      <p className="text-secondary text-sm leading-relaxed">
        Agara Main Road, Thathaguni,
        <br />
        Bychohalli, Bengaluru - 562109
        <br />
        Karnataka
      </p>
    ),
  },
  {
    icon: (
      <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Business Hours",
    content: (
      <p className="text-secondary text-sm leading-relaxed">
        Monday - Saturday: 9:00 AM - 7:00 PM
        <br />
        Sunday: By appointment
      </p>
    ),
  },
  {
    icon: (
      <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Follow Us",
    content: (
      <a
        href="https://www.instagram.com/jmj_events22/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:text-primary-dark transition-colors text-sm"
      >
        @jmj_events22 on Instagram
      </a>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <FadeInView>
          <div className="text-center mb-16">
            <motion.span
              className="text-primary text-sm font-medium tracking-widest uppercase"
              whileHover={{ letterSpacing: "0.2em" }}
            >
              Get in Touch
            </motion.span>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold mt-3 mb-4">
              Contact Us
            </h2>
            <p className="text-secondary text-lg max-w-2xl mx-auto">
              Ready to bring your vision to life? Reach out to us today.
            </p>
            <div className="w-16 h-0.5 bg-primary mx-auto mt-6" />
          </div>
        </FadeInView>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            {contactItems.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <motion.div
                  className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"
                  whileHover={{ rotate: 360, backgroundColor: "rgba(201,169,110,0.2)" }}
                  transition={{ duration: 0.5 }}
                >
                  {item.icon}
                </motion.div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  {item.content}
                </div>
              </motion.div>
            ))}
          </div>

          <FadeInView direction="right" delay={0.2}>
            <motion.div
              className="rounded-xl border border-border bg-card p-6"
              whileHover={{ boxShadow: "0 20px 40px rgba(0,0,0,0.06)" }}
            >
              <h3 className="font-semibold text-lg mb-4">
                Send Us a Message
              </h3>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  const phone = "917892645796";
                  const name = (
                    document.getElementById("name") as HTMLInputElement
                  )?.value;
                  const message = (
                    document.getElementById("message") as HTMLTextAreaElement
                  )?.value;
                  const text = encodeURIComponent(
                    `Hello JMJ Events & Interiors,%0A%0AName: ${name || "Not provided"}%0AMessage: ${message || "I have an enquiry."}`
                  );
                  window.open(
                    `https://wa.me/${phone}?text=${text}`,
                    "_blank"
                  );
                }}
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <motion.input
                    id="name"
                    type="text"
                    placeholder="Your Name"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary transition-colors"
                    whileFocus={{ scale: 1.01 }}
                  />
                  <motion.input
                    id="phone"
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary transition-colors"
                    whileFocus={{ scale: 1.01 }}
                  />
                </div>
                <motion.input
                  id="email"
                  type="email"
                  placeholder="Email (optional)"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary transition-colors"
                  whileFocus={{ scale: 1.01 }}
                />
                <motion.select
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary transition-colors text-muted"
                  whileFocus={{ scale: 1.01 }}
                >
                  <option value="">I&apos;m interested in...</option>
                  <option value="wedding">Wedding Planning</option>
                  <option value="event">Event Management</option>
                  <option value="interior">Interior Design</option>
                  <option value="decor">Home Decor</option>
                  <option value="warehouse">Warehouse Rental</option>
                  <option value="other">Other</option>
                </motion.select>
                <motion.textarea
                  id="message"
                  placeholder="Tell us about your requirement..."
                  rows={4}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary transition-colors resize-none"
                  whileFocus={{ scale: 1.01 }}
                />
                <motion.button
                  type="submit"
                  className="w-full rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 10px 25px -5px rgba(201,169,110,0.4)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send via WhatsApp
                </motion.button>
              </form>
            </motion.div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
