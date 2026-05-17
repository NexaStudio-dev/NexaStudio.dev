"use client";

import { motion } from "framer-motion";

export function Identity() {
  return (
    <section id="identity" className="section-shell">
      <div className="nexo-container grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="nexo-kicker">About / Studio technique</p>
          <h2 className="mt-5 font-display text-4xl font-semibold md:text-7xl">Un seul endroit pour creer, connecter et gerer ton projet.</h2>
        </div>
        <div className="grid gap-4">
          {["Des plugins Minecraft prets a vendre ou entierement personnalises", "Des serveurs complets avec accompagnement, infra et configuration", "Des sites, API, bots Discord et scripts FiveM faits sur mesure"].map((text, index) => (
            <motion.div
              key={text}
              className="nexo-card p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ delay: index * 0.12 }}
            >
              <div className="service-index relative z-10">0{index + 1}</div>
              <p className="relative z-10 mt-3 text-xl leading-8 text-white/78">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
