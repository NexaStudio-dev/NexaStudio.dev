import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth-store";
import { getPluginBySlug } from "@/lib/plugin-utils";
import { hasPurchase } from "@/lib/purchase-store";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plugin = await getPluginBySlug(slug);
  const user = await getCurrentUser();

  if (!plugin || !user) {
    return NextResponse.json({ error: "Téléchargement invalide." }, { status: 400 });
  }

  if (plugin.priceCents > 0 && !(await hasPurchase(user.email, plugin.slug))) {
    return NextResponse.json({ error: "Achat requis pour télécharger ce plugin." }, { status: 403 });
  }

  const content = [
    `NexoStudio download`,
    `Plugin: ${plugin.name}`,
    `Version: ${plugin.version}`,
    `Compte: ${user.email}`,
    "",
    "Ce fichier texte remplace le .jar en local. En production, cette route doit streamer le fichier privé depuis un stockage sécurisé."
  ].join("\n");

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${plugin.fileName.replace(".jar", ".txt")}"`
    }
  });
}
