import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth-store";
import { getPluginBySlug } from "@/lib/plugin-utils";
import { addPurchase } from "@/lib/purchase-store";

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  const { pluginSlug } = (await request.json()) as { pluginSlug?: string };
  const plugin = pluginSlug ? await getPluginBySlug(pluginSlug) : null;

  if (!plugin || !user) {
    return NextResponse.json({ error: "Plugin ou compte client invalide." }, { status: 400 });
  }

  if (plugin.priceCents === 0) {
    await addPurchase({
      slug: plugin.slug,
      name: plugin.name,
      fileName: plugin.fileName,
      type: plugin.type,
      purchasedAt: new Date().toLocaleString("fr-FR"),
      email: user.email
    });
    return NextResponse.json({
      url: `/download/success?plugin=${plugin.slug}&mode=free`
    });
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;
  const stripeSecret = process.env.STRIPE_SECRET_KEY;

  if (!stripeSecret || !plugin.stripePriceId || plugin.stripePriceId.includes("replace_me")) {
    await addPurchase({
      slug: plugin.slug,
      name: plugin.name,
      fileName: plugin.fileName,
      type: plugin.type,
      purchasedAt: new Date().toLocaleString("fr-FR"),
      email: user.email
    });
    return NextResponse.json({
      url: `/download/success?plugin=${plugin.slug}&mode=demo`
    });
  }

  const body = new URLSearchParams({
    mode: "payment",
    "line_items[0][price]": plugin.stripePriceId,
    "line_items[0][quantity]": "1",
    customer_email: user.email,
    client_reference_id: `${user.email}:${plugin.slug}`,
    success_url: `${origin}/download/success?plugin=${plugin.slug}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/plugins/${plugin.slug}?cancelled=1`,
    "metadata[pluginSlug]": plugin.slug,
    "metadata[email]": user.email
  });

  const stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${stripeSecret}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body
  });

  if (!stripeResponse.ok) {
    return NextResponse.json({ error: "Stripe n’a pas pu créer la session de paiement." }, { status: 502 });
  }

  const session = (await stripeResponse.json()) as { url?: string };
  return NextResponse.json({ url: session.url });
}
