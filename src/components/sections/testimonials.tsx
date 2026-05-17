"use client";

import { motion } from "framer-motion";

const memories = [
  "Le plugin correspondait exactement au gameplay qu'on voulait.",
  "On voulait un serveur propre sans passer trois semaines dans la config.",
  "Le bot Discord et le site ont rendu le projet beaucoup plus serieux."
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section-shell">
      <div className="nexo-container">
        <p className="nexo-kicker">Retours / Simple et efficace</p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {memories.map((memory, index) => (
            <motion.article
              key={memory}
              className="nexo-card min-h-72 p-7"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="service-index relative z-10">CLIENT 0{index + 1}</div>
              <p className="relative z-10 mt-10 text-2xl leading-9 text-white/82">{memory}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
