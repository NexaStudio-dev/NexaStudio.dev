import { NextRequest, NextResponse } from "next/server";
import { deleteManagedPlugin, getManagedPlugins, saveManagedPlugin } from "@/lib/content-store";
import { getCurrentUser } from "@/lib/auth-store";
import { promises as fs } from "fs";
import path from "path";

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET() {
  return NextResponse.json(await getManagedPlugins());
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (user?.role !== "admin") {
    return NextResponse.json({ error: "Accès admin requis." }, { status: 403 });
  }

  const contentType = request.headers.get("content-type") ?? "";
  const isFormData = contentType.includes("multipart/form-data");
  const body = isFormData ? await request.formData() : await request.json();
  const getValue = (key: string) => (body instanceof FormData ? body.get(key) : body[key]);
  const name = String(getValue("name") ?? "").trim();
  const version = String(getValue("version") ?? "1.0.0").trim();
  const type = getValue("type") === "Free" ? "Free" : "Premium";
  const priceCents = Number(getValue("priceCents") ?? 0);

  if (!name) {
    return NextResponse.json({ error: "Nom du plugin requis." }, { status: 400 });
  }

  let logoUrl = String(getValue("logoUrl") ?? "");
  const logo = body instanceof FormData ? body.get("logo") : null;

  if (logo instanceof File && logo.size > 0) {
    if (logo.size > 2_000_000) {
      return NextResponse.json({ error: "Logo trop lourd. Maximum 2 Mo." }, { status: 400 });
    }

    const allowed = ["image/png", "image/jpeg", "image/webp", "image/gif"];
    if (!allowed.includes(logo.type)) {
      return NextResponse.json({ error: "Format de logo invalide." }, { status: 400 });
    }

    const ext = path.extname(logo.name) || ".png";
    const fileName = `${slugify(name)}-${Date.now()}${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads", "plugins");
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileName), Buffer.from(await logo.arrayBuffer()));
    logoUrl = `/uploads/plugins/${fileName}`;
  }

  const plugin = {
    slug: slugify(String(getValue("slug") || name)),
    name,
    type,
    price: type === "Free" ? "Gratuit" : `${(priceCents / 100).toFixed(2).replace(".", ",")} €`,
    priceCents: type === "Free" ? 0 : priceCents,
    stripePriceId: getValue("stripePriceId") ? String(getValue("stripePriceId")) : null,
    fileName: String(getValue("fileName") || `${name}-${version}.jar`),
    logoUrl,
    version,
    game: String(getValue("game") || "1.20 - 1.21.4"),
    downloads: String(getValue("downloads") || "0"),
    updated: new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" }),
    description: String(getValue("description") || ""),
    changes: String(getValue("changes") || "")
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean)
  };

  return NextResponse.json(await saveManagedPlugin(plugin));
}

export async function DELETE(request: NextRequest) {
  const user = await getCurrentUser();
  if (user?.role !== "admin") {
    return NextResponse.json({ error: "Accès admin requis." }, { status: 403 });
  }

  const { slug } = (await request.json()) as { slug?: string };

  if (!slug) {
    return NextResponse.json({ error: "Slug requis." }, { status: 400 });
  }

  return NextResponse.json(await deleteManagedPlugin(slug));
}
