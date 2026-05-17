import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth-store";
import { getPluginBySlug } from "@/lib/plugin-utils";
import { addPurchase } from "@/lib/purchase-store";

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  const { pluginSlug, sessionId } = (await request.json()) as { pluginSlug?: string; sessionId?: string };
  const plugin = pluginSlug ? await getPluginBySlug(pluginSlug) : null;

  if (!user || !plugin) {
    return NextResponse.json({ error: "Compte ou plugin invalide." }, { status: 400 });
  }

  if (plugin.priceCents > 0 && sessionId && process.env.STRIPE_SECRET_KEY) {
    const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${sessionId}`, {
      headers: {
        Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`
      }
    });
    const session = (await response.json()) as { payment_status?: string; customer_email?: string };
    if (!response.ok || session.payment_status !== "paid" || session.customer_email !== user.email) {
      return NextResponse.json({ error: "Paiement non validé." }, { status: 402 });
    }
  }

  await addPurchase({
    slug: plugin.slug,
    name: plugin.name,
    fileName: plugin.fileName,
    type: plugin.type,
    purchasedAt: new Date().toLocaleString("fr-FR"),
    email: user.email
  });

  return NextResponse.json({ ok: true });
}
