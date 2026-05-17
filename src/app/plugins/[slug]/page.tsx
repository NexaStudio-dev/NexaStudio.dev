import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PluginPurchasePanel } from "@/components/shop/plugin-purchase-panel";
import { getPluginBySlug, getAllPlugins } from "@/lib/plugin-utils";

const siteUrl = "https://nexastudio.dev";

export async function generateStaticParams() {
  const plugins = await getAllPlugins();
  return plugins.map((plugin) => ({ slug: plugin.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const plugin = await getPluginBySlug(slug);

  if (!plugin) {
    return { title: "Plugin introuvable" };
  }

  const title = `${plugin.name} — Plugin Minecraft ${plugin.type} ${plugin.version}`;
  const description = `${plugin.description} Compatible Minecraft ${plugin.game}. ${plugin.type === "Free" ? "Téléchargement gratuit." : `Disponible à ${plugin.price}.`} Changelog inclus.`;
  const url = `${siteUrl}/plugins/${plugin.slug}`;

  return {
    title,
    description,
    alternates: { canonical: `/plugins/${plugin.slug}` },
    openGraph: {
      title: `${plugin.name} — NexaStudio`,
      description,
      url,
      type: "website",
      ...(plugin.logoUrl ? { images: [{ url: plugin.logoUrl, alt: plugin.name }] } : {})
    },
    twitter: {
      card: "summary",
      title: `${plugin.name} — Plugin Minecraft ${plugin.type}`,
      description
    }
  };
}

export default async function PluginPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plugin = await getPluginBySlug(slug);

  if (!plugin) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": plugin.priceCents > 0 ? "Product" : "SoftwareApplication",
    name: plugin.name,
    description: plugin.description,
    url: `${siteUrl}/plugins/${plugin.slug}`,
    applicationCategory: "GameApplication",
    operatingSystem: "Minecraft Java Edition",
    softwareVersion: plugin.version,
    ...(plugin.priceCents > 0
      ? {
          offers: {
            "@type": "Offer",
            price: (plugin.priceCents / 100).toFixed(2),
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: `${siteUrl}/plugins/${plugin.slug}`
          }
        }
      : {
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock"
          }
        }),
    publisher: {
      "@type": "Organization",
      name: "NexaStudio",
      url: siteUrl
    }
  };

  return (
    <main className="section-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="nexo-container grid gap-8 lg:grid-cols-[1fr_340px]">
        <section>
          <p className="nexo-kicker">Release plugin</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {plugin.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={plugin.logoUrl} alt={plugin.name} className="h-20 w-20 rounded-2xl border border-white/10 object-cover" />
            ) : (
              <div className="grid h-20 w-20 place-items-center rounded-2xl border border-cyan-200/25 bg-cyan-300/10 font-display text-3xl font-semibold text-cyan-100">
                {plugin.name.slice(0, 1)}
              </div>
            )}
            <h1 className="font-display text-5xl font-semibold md:text-7xl">{plugin.name}</h1>
            <span className="rounded-lg border border-cyan-200/25 bg-cyan-300/10 px-3 py-1 font-mono text-xs uppercase text-cyan-100">{plugin.type}</span>
          </div>
          <p className="nexo-muted mt-5 max-w-3xl text-lg leading-8">{plugin.description}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {[
              ["Version", plugin.version],
              ["Minecraft", plugin.game],
              ["Downloads", plugin.downloads],
              ["Mis à jour", plugin.updated]
            ].map(([label, value]) => (
              <article key={label} className="nexo-card p-5">
                <p className="service-index relative z-10">{label}</p>
                <p className="relative z-10 mt-3 font-display text-xl font-semibold">{value}</p>
              </article>
            ))}
          </div>

          <div className="glass-panel mt-8 rounded-[1.2rem] p-6">
            <h2 className="font-display text-3xl font-semibold">Changelog</h2>
            <ul className="mt-5 grid gap-3 text-white/64">
              {plugin.changes.map((change) => (
                <li key={change}>• {change}</li>
              ))}
            </ul>
          </div>
        </section>

        <PluginPurchasePanel plugin={plugin} />
      </div>
    </main>
  );
}
