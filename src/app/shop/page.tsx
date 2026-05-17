import type { Metadata } from "next";
import Link from "next/link";
import { Download, Tag } from "lucide-react";
import { getManagedPlugins } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop — Plugins Minecraft Premium & Gratuits",
  description:
    "Achète ou télécharge les plugins Minecraft NexaStudio : premium et gratuits, compatibles Paper/Spigot 1.20–1.21.4, changelog détaillé et mises à jour incluses.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Shop Plugins Minecraft — NexaStudio",
    description: "Plugins Minecraft premium et gratuits, Paper/Spigot 1.20–1.21.4, changelog et support.",
    url: "https://nexastudio.dev/shop"
  }
};

export default async function ShopPage() {
  const plugins = await getManagedPlugins();

  return (
    <main className="section-shell">
      <div className="nexo-container">
        <p className="nexo-kicker">Shop / Releases plugins</p>
        <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold md:text-7xl">Plugins Minecraft uniques, propres et lisibles.</h1>
        <p className="nexo-muted mt-5 max-w-2xl leading-8">
          Retrouve les releases gratuites et payantes, les versions supportées, les notes de mise à jour et les demandes de plugin sur mesure.
        </p>

        <div className="mt-12 grid gap-5">
          {plugins.map((plugin) => (
            <article key={plugin.name} className="glass-panel rounded-[1.2rem] p-5">
              <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    {plugin.logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={plugin.logoUrl} alt="" className="h-14 w-14 rounded-xl border border-white/10 object-cover" />
                    ) : (
                      <div className="grid h-14 w-14 place-items-center rounded-xl border border-cyan-200/25 bg-cyan-300/10 font-display text-xl font-semibold text-cyan-100">
                        {plugin.name.slice(0, 1)}
                      </div>
                    )}
                    <h2 className="font-display text-3xl font-semibold">{plugin.name}</h2>
                    <span className="rounded-lg border border-cyan-200/25 bg-cyan-300/10 px-3 py-1 font-mono text-xs uppercase text-cyan-100">{plugin.type}</span>
                    <span className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-1 font-mono text-xs uppercase text-white/62">{plugin.version}</span>
                  </div>
                  <p className="nexo-muted mt-4 max-w-3xl leading-7">{plugin.description}</p>
                  <div className="mt-5 grid gap-2 text-sm text-white/58 md:grid-cols-3">
                    <span>Versions: {plugin.game}</span>
                    <span>Téléchargements: {plugin.downloads}</span>
                    <span>Mis à jour: {plugin.updated}</span>
                  </div>
                  <ul className="mt-5 grid gap-2 text-sm text-white/62">
                    {plugin.changes.map((change) => (
                      <li key={change}>• {change}</li>
                    ))}
                  </ul>
                </div>
                <div className="grid gap-3 md:w-48">
                  <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4 text-center">
                    <Tag className="mx-auto text-cyan-100" size={18} />
                    <p className="mt-2 font-display text-2xl font-semibold">{plugin.price}</p>
                  </div>
                  <Link href={`/plugins/${plugin.slug}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-4 py-3 text-sm text-cyan-50">
                    <Download size={16} />
                    Voir la release
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
