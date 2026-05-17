"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useState } from "react";
import { MorphButton } from "@/components/ui/morph-button";

export function ContactPortal() {
  const [energy, setEnergy] = useState(0);

  return (
    <section id="contact" className="section-shell">
      <div className="nexo-container grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
        <div>
          <p className="nexo-kicker">Contact / Devis rapide</p>
          <h2 className="mt-5 font-display text-4xl font-semibold md:text-7xl">Dis-nous ce que tu veux creer.</h2>
        </div>
        <form className="glass-panel relative overflow-hidden rounded-[1.4rem] p-6 md:p-8">
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(34,211,238,0.18),transparent_22rem)]"
            animate={{ opacity: 0.35 + energy / 180 }}
          />
          <div className="relative grid gap-5">
            {["Nom", "Discord ou email", "Type de projet"].map((label) => (
              <label key={label} className="grid gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white/52">
                {label}
                <input
                  onChange={(event) => setEnergy(Math.min(100, event.currentTarget.value.length * 7))}
                  className="rounded-xl border border-white/10 bg-white/[0.045] px-4 py-4 font-sans text-base tracking-normal text-white outline-none transition focus:border-cyan-200/55 focus:shadow-glow"
                />
              </label>
            ))}
            <label className="grid gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white/52">
              Message
              <textarea
                rows={5}
                onChange={(event) => setEnergy(Math.min(100, event.currentTarget.value.length / 2))}
                className="resize-none rounded-xl border border-white/10 bg-white/[0.045] px-4 py-4 font-sans text-base tracking-normal text-white outline-none transition focus:border-cyan-200/55 focus:shadow-glow"
              />
            </label>
            <div className="flex items-center justify-between gap-4">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                <motion.div className="h-full bg-cyan-300" animate={{ width: `${energy}%` }} />
              </div>
              <MorphButton type="button">
                Envoyer <Send className="ml-2 inline" size={14} />
              </MorphButton>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
