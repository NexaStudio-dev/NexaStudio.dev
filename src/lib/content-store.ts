import { promises as fs } from "fs";
import path from "path";
import { pluginReleases, privateProjects } from "@/lib/site-data";

export type ManagedPlugin = (typeof pluginReleases)[number];
export type ManagedProject = (typeof privateProjects)[number] & {
  id: string;
};

type ContentStore = {
  plugins: ManagedPlugin[];
  projects: ManagedProject[];
};

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "nexa-content.json");

const defaultProjects: ManagedProject[] = privateProjects.map((project, index) => ({
  ...project,
  id: `project-${index + 1}`
}));

const defaults: ContentStore = {
  plugins: pluginReleases,
  projects: defaultProjects
};

async function readStore(): Promise<ContentStore> {
  try {
    const raw = await fs.readFile(dataFile, "utf8");
    const parsed = JSON.parse(raw) as Partial<ContentStore>;
    return {
      plugins: Array.isArray(parsed.plugins) ? parsed.plugins : defaults.plugins,
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects
    };
  } catch {
    return defaults;
  }
}

async function writeStore(store: ContentStore) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(store, null, 2), "utf8");
}

export async function getManagedPlugins() {
  const store = await readStore();
  return store.plugins;
}

export async function getManagedPlugin(slug: string) {
  const plugins = await getManagedPlugins();
  return plugins.find((plugin) => plugin.slug === slug);
}

export async function saveManagedPlugin(plugin: ManagedPlugin) {
  const store = await readStore();
  const next = [plugin, ...store.plugins.filter((item) => item.slug !== plugin.slug)];
  await writeStore({ ...store, plugins: next });
  return next;
}

export async function deleteManagedPlugin(slug: string) {
  const store = await readStore();
  const next = store.plugins.filter((plugin) => plugin.slug !== slug);
  await writeStore({ ...store, plugins: next });
  return next;
}

export async function getManagedProjects() {
  const store = await readStore();
  return store.projects;
}

export async function saveManagedProject(project: ManagedProject) {
  const store = await readStore();
  const next = [project, ...store.projects.filter((item) => item.id !== project.id)];
  await writeStore({ ...store, projects: next });
  return next;
}

export async function deleteManagedProject(id: string) {
  const store = await readStore();
  const next = store.projects.filter((project) => project.id !== id);
  await writeStore({ ...store, projects: next });
  return next;
}
