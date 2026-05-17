import { promises as fs } from "fs";
import path from "path";

type SetupState = {
  installed: boolean;
  installedAt?: string;
  siteName?: string;
  domain?: string;
};

const dataDir = path.join(process.cwd(), "data");
const setupFile = path.join(dataDir, "nexo-setup.json");

export async function getSetupState(): Promise<SetupState> {
  try {
    return JSON.parse(await fs.readFile(setupFile, "utf8")) as SetupState;
  } catch {
    return { installed: false };
  }
}

export async function markInstalled(siteName: string, domain: string) {
  const state: SetupState = {
    installed: true,
    installedAt: new Date().toISOString(),
    siteName,
    domain
  };

  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(setupFile, JSON.stringify(state, null, 2), "utf8");
  return state;
}
