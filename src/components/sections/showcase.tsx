"use client";

import { motion } from "framer-motion";

const projects = [
  { name: "Plugin Minecraft Premium", meta: "Free / paid / custom" },
  { name: "Serveur Minecraft complet", meta: "Setup + infra + shop" },
  { name: "Site web & API", meta: "Vitrine / shop / entreprise" },
  { name: "Bot Discord & FiveM", meta: "Node.js / Python / scripts RP" }
];

export function Showcase() {
  return (
    <section id="showcase" className="section-shell overflow-hidden">
      <div className="nexo-container">
        <p className="nexo-kicker">Offres / Packs populaires</p>
        <div className="mt-8 grid gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.name}
              className="nexo-card group p-6 md:p-8"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <h2 className="font-display text-4xl font-semibold md:text-7xl">{project.name}</h2>
                  <p className="mt-3 font-mono text-sm uppercase tracking-[0.16em] text-cyan-100/58">{project.meta}</p>
                </div>
                <div className="hero-panel-grid grid h-28 w-full place-items-center rounded-xl border border-white/10 bg-cyan-300/[0.055] font-mono text-sm uppercase tracking-[0.16em] text-white/70 md:w-72">
                  Demander details
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
