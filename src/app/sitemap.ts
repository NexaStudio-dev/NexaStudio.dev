import type { MetadataRoute } from "next";

const routes = ["", "/services", "/shop", "/projets", "/devis", "/download", "/mentions-legales", "/cgu", "/cgv", "/confidentialite"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://nexastudio.dev${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7
  }));
}
