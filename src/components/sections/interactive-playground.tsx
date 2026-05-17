"use client";

import { useState } from "react";
import Link from "next/link";

export function InteractivePlayground() {
  const [active, setActive] = useState(0);
  const projectTypes = [
    { label: "Minecraft", description: "Plugin, serveur complet, shop, configuration ou infrastructure." },
    { label: "Site web", description: "Vitrine, shop, entreprise, dashboard ou interface sur mesure." },
    { label: "API", description: "Backend propre pour connecter site, serveur, Discord ou services externes." },
    { label: "Discord", description: "Bot Node.js/Python, tickets, modération, commandes et automatisations." }
  ];

  return (
    <section id="playground" className="section-shell">
      <div className="nexo-container">
        <div>
          <p className="nexo-kicker">Demo / Choix rapide</p>
          <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold md:text-7xl">Sélectionne le type de projet qui te parle.</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {projectTypes.map((item, index) => (
              <button
                key={item.label}
                onClick={() => setActive(index)}
                className={`rounded-xl border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition ${
                  active === index ? "border-cyan-200/55 bg-cyan-300/15 text-cyan-50" : "border-white/10 bg-white/[0.04] text-white/58"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <article className="nexo-card p-6">
            <p className="service-index relative z-10">{projectTypes[active].label}</p>
            <h3 className="relative z-10 mt-4 font-display text-3xl font-semibold">Projet sur mesure</h3>
            <p className="nexo-muted relative z-10 mt-4 max-w-2xl leading-8">{projectTypes[active].description}</p>
          </article>
          <Link href="/devis" className="rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-5 py-3 text-sm text-cyan-50">
            Demander un devis
          </Link>
        </div>
      </div>
    </section>
  );
}
