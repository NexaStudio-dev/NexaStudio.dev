"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, Server } from "lucide-react";
import { MorphButton } from "@/components/ui/morph-button";

const NexoScene = dynamic(() => import("@/components/3d/nexo-scene").then((mod) => mod.NexoScene), { ssr: false });

export function Hero() {
  return (
    <section id="hero" className="section-shell grid min-h-screen place-items-center overflow-hidden pt-28">
      <div className="absolute inset-0 opacity-60 hero-panel-grid" />
      <div className="absolute inset-0 opacity-80">
        <NexoScene />
      </div>
      <div className="nexo-container relative z-10 grid items-center gap-8 md:grid-cols-[1.04fr_0.82fr]">
        <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.25, duration: 0.65 }}>
          <div className="status-pill mb-5">
            <Server size={14} /> Minecraft, web, bots, API & FiveM
          </div>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[0.96] tracking-normal md:text-8xl">
            Des outils sur mesure <span className="text-gradient">pour lancer ton projet.</span>
          </h1>
          <p className="nexo-muted mt-7 max-w-2xl text-lg leading-8">
            Plugins Minecraft gratuits ou payants, developpement custom, serveur complet, infrastructure, site web, API, bot Discord et scripts FiveM. Une offre claire, propre, orientee resultat.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <MorphButton onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}>Voir les services</MorphButton>
            <MorphButton variant="ghost" onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}>
              Demander un devis <ArrowUpRight className="ml-2 inline" size={15} />
            </MorphButton>
          </div>
        </motion.div>
        <motion.div
          className="glass-panel relative min-h-[24rem] overflow-hidden rounded-[1.4rem] p-5 md:p-6"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.45, duration: 0.65 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(34,211,238,0.18),transparent_18rem)]" />
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-white/48">Nexo stack</div>
            <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-cyan-100/74">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-glow" />
              Online
            </div>
          </div>
          {["Plugins Minecraft", "Serveur complet", "Sites & API", "Bots Discord / FiveM"].map((item, index) => (
            <motion.div
              key={item}
              className="nexo-card relative z-10 mt-4 flex items-center justify-between p-4"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.58 + index * 0.08 }}
            >
              <span className="relative z-10 font-display text-lg">{item}</span>
              <span className="relative z-10 font-mono text-xs text-cyan-100/58">0{index + 1}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
