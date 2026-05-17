"use client";

import { motion } from "framer-motion";

const steps = ["Brief", "Devis", "Build", "Tests", "Livraison"];

export function NeuralProcess() {
  return (
    <section id="process" className="section-shell">
      <div className="nexo-container">
        <p className="nexo-kicker">Process / Simple et carre</p>
        <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold md:text-7xl">Tu expliques, on chiffre, on livre proprement.</h2>
        <div className="mt-16 grid gap-4 md:grid-cols-5">
          {steps.map((step, index) => (
            <div key={step} className="relative">
              {index < steps.length - 1 ? (
                <motion.div
                  className="absolute left-1/2 top-12 hidden h-px w-full bg-gradient-to-r from-cyan-300/75 to-blue-500/20 md:block"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.7 }}
                  style={{ transformOrigin: "left" }}
                />
              ) : null}
              <motion.div
                className="nexo-card relative z-10 p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-xl border border-cyan-200/25 bg-cyan-300/10 font-mono text-cyan-100">
                  0{index + 1}
                </div>
                <h3 className="relative z-10 mt-5 font-display text-xl font-semibold">{step}</h3>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
