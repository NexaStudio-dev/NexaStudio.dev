import type { Metadata } from "next";
import Link from "next/link";
import { LockKeyhole, ArrowRight } from "lucide-react";
import { getManagedProjects } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projets — Réalisations Minecraft, Web, Discord & FiveM",
  description:
    "Réalisations NexaStudio : serveurs Minecraft complets, dashboards staff, bots Discord et scripts FiveM livrés pour des clients privés. Anonymisé, propre, documenté.",
  alternates: { canonical: "/projets" },
  openGraph: {
    title: "Projets réalisés — NexaStudio",
    description: "Réalisations Minecraft, web, Discord et FiveM pour clients privés.",
    url: "https://nexastudio.dev/projets"
  }
};

export default async function ProjetsPage() {
  const projects = await getManagedProjects();

  return (
    <main className="section-shell">
      <div className="nexo-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="nexo-kicker">Projets privés</p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold md:text-7xl">
              Des réalisations partagées sans exposer les clients.
            </h1>
            <p className="nexo-muted mt-5 max-w-2xl leading-8">
              Certains projets sont réalisés pour des serveurs, particuliers ou communautés privées. Cette page montre le type de travail livré sans révéler les informations sensibles.
            </p>
          </div>
          <Link href="/devis" className="rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-5 py-3 text-sm text-cyan-50">
            Demander un projet similaire
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="nexo-card p-6">
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <p className="service-index">{project.client} / {project.year}</p>
                  <h2 className="mt-4 font-display text-3xl font-semibold">{project.title}</h2>
                </div>
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-200/25 bg-cyan-300/10 text-cyan-100">
                  <LockKeyhole size={18} />
                </div>
              </div>

              <p className="nexo-muted relative z-10 mt-5 leading-8">{project.description}</p>

              <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-1 text-xs text-white/62">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="relative z-10 mt-6 border-t border-white/10 pt-5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-100/58">Livré</p>
                <ul className="mt-3 grid gap-2 text-sm text-white/62">
                  {project.delivered.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <Link href="/devis" className="relative z-10 mt-6 inline-flex items-center gap-2 text-sm text-cyan-100">
                Discuter d’un projet proche <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
