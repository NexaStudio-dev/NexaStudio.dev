"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download, LockKeyhole, ShoppingCart } from "lucide-react";
import type { PluginRelease } from "@/lib/plugin-utils";

type StoredUser = {
  name: string;
  email: string;
  role?: string;
};

type Purchase = {
  slug: string;
  name: string;
  fileName: string;
  type: string;
  purchasedAt: string;
  email: string;
};

export function PluginPurchasePanel({ plugin }: { plugin: PluginRelease }) {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [owned, setOwned] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const load = async () => {
      const me = (await fetch("/api/auth/me").then((response) => response.json())) as { user: StoredUser | null };
      setUser(me.user);
      if (!me.user) return;
      const purchasesResponse = await fetch("/api/purchases");
      const purchasesData = purchasesResponse.ok ? ((await purchasesResponse.json()) as { purchases: Purchase[] }) : { purchases: [] };
      setOwned(purchasesData.purchases.some((purchase) => purchase.slug === plugin.slug));
    };
    void load();
  }, [plugin.slug]);

  const startCheckout = async () => {
    if (!user) {
      setMessage("Connecte-toi avant d’obtenir ce plugin.");
      return;
    }

    setLoading(true);
    setMessage("");
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pluginSlug: plugin.slug })
    });
    const data = (await response.json()) as { url?: string; error?: string };
    setLoading(false);

    if (data.url) {
      window.location.href = data.url;
      return;
    }

    setMessage(data.error ?? "Impossible de démarrer le paiement.");
  };

  const downloadOwned = () => {
    if (!user) return;
    window.location.href = `/api/download/${plugin.slug}`;
  };

  return (
    <aside className="glass-panel h-fit rounded-[1.4rem] p-5">
      <p className="nexo-kicker">Achat & téléchargement</p>
      <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.035] p-5 text-center">
        <p className="font-display text-4xl font-semibold">{plugin.price}</p>
        <p className="nexo-muted mt-2 text-sm">{plugin.type === "Free" ? "Téléchargement lié au compte" : "Paiement sécurisé via Stripe"}</p>
      </div>

      {!user ? (
        <Link href="/connexion" className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-4 py-3 text-sm text-cyan-50">
          <LockKeyhole size={16} />
          Se connecter
        </Link>
      ) : owned ? (
        <button onClick={downloadOwned} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-4 py-3 text-sm text-cyan-50">
          <Download size={16} />
          Télécharger
        </button>
      ) : (
        <button onClick={startCheckout} disabled={loading} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-4 py-3 text-sm text-cyan-50 disabled:opacity-50">
          <ShoppingCart size={16} />
          {loading ? "Chargement..." : plugin.priceCents === 0 ? "Obtenir gratuitement" : "Payer avec Stripe"}
        </button>
      )}

      {message ? <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.035] p-3 text-sm text-white/62">{message}</p> : null}

      <div className="mt-5 grid gap-2 text-sm text-white/50">
        <span>Compte requis: oui</span>
        <span>Fichier: {plugin.fileName}</span>
        <span>Domaine download: download.nexastudio.dev</span>
      </div>
    </aside>
  );
}
