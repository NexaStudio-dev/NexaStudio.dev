"use client";

import { motion } from "framer-motion";
import { Bot, Boxes, Code2, Globe2, Plug, Server, TerminalSquare } from "lucide-react";

const services = [
  { title: "Plugins Minecraft", icon: Plug, copy: "Plugins gratuits ou payants, SpigotMC, menus, economies, permissions et features serveur." },
  { title: "Plugin custom", icon: Code2, copy: "Creation de plugin Minecraft personnalisable selon ton gameplay, ton shop ou ta communaute." },
  { title: "Serveur complet", icon: Boxes, copy: "Accompagnement pour creer un serveur Minecraft complet: concept, setup, plugins, boutique et Discord." },
  { title: "Sysadmin infra", icon: Server, copy: "Gestion complete de l'infrastructure: VPS, securite, backups, monitoring, panels et deploiement." },
  { title: "Site sur mesure", icon: Globe2, copy: "Site vitrine, shop, entreprise, panel ou landing page avec design propre et responsive." },
  { title: "API custom", icon: TerminalSquare, copy: "Creation d'API pour connecter site, serveur, dashboard, paiements, Discord ou services externes." },
  { title: "Bot Discord", icon: Bot, copy: "Bots Node.js ou Python: moderation, tickets, commandes, stats, automatisations et integrations." },
  { title: "Scripts FiveM", icon: Code2, copy: "Scripts FiveM sur mesure pour serveur RP, jobs, menus, economie, UI et outils admin." }
];

export function Services() {
  return (
    <section id="services" className="section-shell">
      <div className="nexo-container">
        <p className="nexo-kicker">Services / Creation, infra, automatisation</p>
        <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold md:text-7xl">Des prestations claires pour projets Minecraft, web et gaming.</h2>
        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {services.map(({ title, icon: Icon, copy }, index) => (
            <motion.article
              key={title}
              className="nexo-card group min-h-72 p-6"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 180, damping: 20, delay: index * 0.025 }}
            >
              <div className="relative z-10 grid h-14 w-14 place-items-center rounded-xl border border-cyan-200/22 bg-cyan-300/10 text-cyan-100">
                <Icon />
              </div>
              <h3 className="relative z-10 mt-10 font-display text-2xl font-semibold">{title}</h3>
              <p className="nexo-muted relative z-10 mt-4 leading-7">{copy}</p>
              <div className="nexo-glow-line relative z-10 mt-8 opacity-45 transition group-hover:opacity-100" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
