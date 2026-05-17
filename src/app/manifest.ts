import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NexaStudio",
    short_name: "NexaStudio",
    description: "Plugins Minecraft, web, API, Discord et FiveM sur mesure.",
    start_url: "/",
    display: "standalone",
    background_color: "#060914",
    theme_color: "#22D3EE",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml"
      }
    ]
  };
}
