"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download, LockKeyhole } from "lucide-react";

type User = { email: string; name: string };
type Purchase = {
  slug: string;
  name: string;
  fileName: string;
  type: string;
  purchasedAt: string;
  email: string;
};
type Plugin = {
  slug: string;
  name: string;
  type: string;
  price: string;
};

export function DownloadCenter() {
  const [user, setUser] = useState<User | null>(null);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [plugins, setPlugins] = useState<Plugin[]>([]);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then(async (data: { user: User | null }) => {
        setUser(data.user);
        if (!data.user) return;
        const purchasesResponse = await fetch("/api/purchases");
        const purchasesData = purchasesResponse.ok ? ((await purchasesResponse.json()) as { purchases: Purchase[] }) : { purchases: [] };
        setPurchases(purchasesData.purchases);
      })
      .catch(() => setUser(null));
    fetch("/api/admin/plugins")
      .then((response) => response.json())
      .then((items: Plugin[]) => setPlugins(items))
      .catch(() => setPlugins([]));
  }, []);

  if (!user) {
    return (
      <main className="section-shell">
        <div className="nexo-container">
          <div className="glass-panel rounded-[1.4rem] p-8">
            <LockKeyhole className="text-cyan-100" />
            <h1 className="mt-5 font-display text-5xl font-semibold">Connexion requise</h1>
            <p className="nexo-muted mt-4">Connecte-toi pour accéder aux fichiers liés à ton compte client.</p>
            <Link href="/connexion" className="mt-6 inline-flex rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-5 py-3 text-sm text-cyan-50">
              Se connecter
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="section-shell">
      <div className="nexo-container">
        <p className="nexo-kicker">download.nexastudio.dev</p>
        <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold md:text-7xl">Centre de téléchargement</h1>
        <p className="nexo-muted mt-5 max-w-2xl leading-8">Plugins gratuits et achats premium liés à ton compte client: {user.email}</p>

        <div className="mt-10 grid gap-4">
          {purchases.length ? (
            purchases.map((purchase) => (
              <article key={`${purchase.slug}-${purchase.email}`} className="glass-panel rounded-[1.2rem] p-5">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <p className="service-index">{purchase.type} / {purchase.purchasedAt}</p>
                    <h2 className="mt-2 font-display text-2xl font-semibold">{purchase.name}</h2>
                    <p className="nexo-muted mt-2">{purchase.fileName}</p>
                  </div>
                  <a href={`/api/download/${purchase.slug}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-4 py-3 text-sm text-cyan-50">
                    <Download size={16} />
                    Télécharger
                  </a>
                </div>
              </article>
            ))
          ) : (
            <div className="glass-panel rounded-[1.2rem] p-6 text-white/62">
              Aucun plugin lié à ton compte pour le moment. Les plugins gratuits peuvent être ajoutés depuis le shop.
            </div>
          )}
        </div>

        <div className="mt-12">
          <p className="nexo-kicker">Plugins disponibles</p>
          <div className="mt-5 grid gap-4 md:grid-cols-4">
            {plugins.map((plugin) => (
              <Link key={plugin.slug} href={`/plugins/${plugin.slug}`} className="nexo-card p-5">
                <p className="service-index relative z-10">{plugin.type}</p>
                <h3 className="relative z-10 mt-4 font-display text-xl font-semibold">{plugin.name}</h3>
                <p className="nexo-muted relative z-10 mt-2 text-sm">{plugin.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
