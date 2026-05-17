import { getManagedPlugin, getManagedPlugins } from "@/lib/content-store";
import { pluginReleases } from "@/lib/site-data";

export type PluginRelease = (typeof pluginReleases)[number];

export async function getPluginBySlug(slug: string) {
  return getManagedPlugin(slug);
}

export async function getAllPlugins() {
  return getManagedPlugins();
}
