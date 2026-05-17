import { promises as fs } from "fs";
import path from "path";

export type ServerPurchase = {
  slug: string;
  name: string;
  fileName: string;
  type: string;
  purchasedAt: string;
  email: string;
};

const dataDir = path.join(process.cwd(), "data");
const purchasesFile = path.join(dataDir, "nexo-purchases.json");

async function readPurchases(): Promise<ServerPurchase[]> {
  try {
    return JSON.parse(await fs.readFile(purchasesFile, "utf8")) as ServerPurchase[];
  } catch {
    return [];
  }
}

async function writePurchases(purchases: ServerPurchase[]) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(purchasesFile, JSON.stringify(purchases, null, 2), "utf8");
}

export async function getPurchasesForEmail(email: string) {
  const purchases = await readPurchases();
  return purchases.filter((purchase) => purchase.email === email);
}

export async function hasPurchase(email: string, slug: string) {
  const purchases = await readPurchases();
  return purchases.some((purchase) => purchase.email === email && purchase.slug === slug);
}

export async function addPurchase(purchase: ServerPurchase) {
  const purchases = await readPurchases();
  const exists = purchases.some((item) => item.email === purchase.email && item.slug === purchase.slug);
  if (exists) return purchases;

  const next = [purchase, ...purchases];
  await writePurchases(next);
  return next;
}
