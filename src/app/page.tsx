import Link from "next/link";
import { ArrowRight, Code2, Server, ShieldCheck, ShoppingBag } from "lucide-react";
import { services } from "@/lib/site-data";

export default function Home() {
  const highlights = services.slice(0, 4);

  return (
    <main>
      <section className="section-shell grid min-h-[calc(100vh-5rem)] place-items-center overflow-hidden">
        <div className="absolute inset-0 hero-panel-grid opacity-55" />
        <div className="nexo-container relative grid gap-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
          <div>
            <p className="status-pill">Minecraft / Web / API / Discord / FiveM</p>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[0.96] md:text-8xl">
              Des solutions propres <span className="text-gradient">pour projets sérieux.</span>
            </h1>
            <p className="nexo-muted mt-7 max-w-2xl text-lg leading-8">
              NexoStudio crée des plugins Minecraft, serveurs complets, infrastructures, sites web, API, bots Discord et scripts FiveM sur mesure.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/services" className="rounded-xl border border-cyan-200/45 bg-cyan-300/14 px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-cyan-50">
                Voir les services
              </Link>
              <Link href="/devis" className="rounded-xl border border-white/12 bg-white/[0.035] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white/76">
                Demander un devis
              </Link>
            </div>
          </div>

          <div className="glass-panel rounded-[1.4rem] p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/48">NexoStudio</p>
              <span className="rounded-lg bg-cyan-300/10 px-3 py-1 font-mono text-xs text-cyan-100">Online</span>
            </div>
            <div className="mt-4 grid gap-4">
              {[
                { label: "Plugins Minecraft", icon: Code2 },
                { label: "Serveurs & infrastructure", icon: Server },
                { label: "Shop & sites web", icon: ShoppingBag },
                { label: "Sécurité & maintenance", icon: ShieldCheck }
              ].map(({ label, icon: Icon }) => (
                <Link href="/services" key={label} className="nexo-card flex items-center justify-between p-4">
                  <span className="relative z-10 flex items-center gap-3">
                    <Icon size={18} className="text-cyan-100" />
                    {label}
                  </span>
                  <ArrowRight size={16} className="relative z-10 text-white/38" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="nexo-container">
          <p className="nexo-kicker">Services principaux</p>
          <div className="mt-8 grid gap-5 md:grid-cols-4">
            {highlights.map((service) => (
              <article key={service.title} className="nexo-card p-6">
                <p className="service-index relative z-10">{service.tag}</p>
                <h2 className="relative z-10 mt-5 font-display text-2xl font-semibold">{service.title}</h2>
                <p className="nexo-muted relative z-10 mt-4 leading-7">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
