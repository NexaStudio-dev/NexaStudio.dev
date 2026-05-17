import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services — Développement Minecraft, Web, API, Discord & FiveM",
  description:
    "Plugins Minecraft sur mesure (Spigot/Paper), serveurs complets, API custom, bots Discord Node.js et scripts FiveM. Chaque service livré proprement avec devis gratuit et délai précis.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services développement — NexaStudio",
    description: "Plugins Minecraft, serveurs complets, API, bots Discord et scripts FiveM sur mesure.",
    url: "https://nexastudio.dev/services"
  }
};

export default function ServicesPage() {
  return (
    <main className="section-shell">
      <div className="nexo-container">
        <p className="nexo-kicker">Services</p>
        <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="max-w-4xl font-display text-5xl font-semibold md:text-7xl">Tout ce qu’il faut pour créer et gérer ton projet.</h1>
          <Link href="/devis" className="rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-5 py-3 text-sm text-cyan-50">
            Demander un devis
          </Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {services.map((service) => (
            <article key={service.title} className="nexo-card p-6">
              <p className="service-index relative z-10">{service.tag}</p>
              <h2 className="relative z-10 mt-5 font-display text-2xl font-semibold">{service.title}</h2>
              <p className="nexo-muted relative z-10 mt-4 leading-7">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
