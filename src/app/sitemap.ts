import type { MetadataRoute } from "next";
import { getManagedPlugins } from "@/lib/content-store";

const siteUrl = "https://nexastudio.dev";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const plugins = await getManagedPlugins();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl,                               lastModified: new Date(), changeFrequency: "weekly",  priority: 1.0 },
    { url: `${siteUrl}/services`,                 lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/shop`,                     lastModified: new Date(), changeFrequency: "weekly",  priority: 0.9 },
    { url: `${siteUrl}/devis`,                    lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/projets`,                  lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/download`,                 lastModified: new Date(), changeFrequency: "weekly",  priority: 0.7 },
    { url: `${siteUrl}/connexion`,                lastModified: new Date(), changeFrequency: "yearly",  priority: 0.3 },
    { url: `${siteUrl}/inscription`,              lastModified: new Date(), changeFrequency: "yearly",  priority: 0.3 },
    { url: `${siteUrl}/mentions-legales`,         lastModified: new Date(), changeFrequency: "yearly",  priority: 0.2 },
    { url: `${siteUrl}/cgu`,                      lastModified: new Date(), changeFrequency: "yearly",  priority: 0.2 },
    { url: `${siteUrl}/cgv`,                      lastModified: new Date(), changeFrequency: "yearly",  priority: 0.2 },
    { url: `${siteUrl}/confidentialite`,          lastModified: new Date(), changeFrequency: "yearly",  priority: 0.2 }
  ];

  const pluginRoutes: MetadataRoute.Sitemap = plugins.map((plugin) => ({
    url: `${siteUrl}/plugins/${plugin.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8
  }));

  return [...staticRoutes, ...pluginRoutes];
}
