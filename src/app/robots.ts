import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin", "/staff", "/dashboard"]
    },
    sitemap: "https://nexastudio.dev/sitemap.xml"
  };
}
