"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle2, Download } from "lucide-react";

type Plugin = {
  slug: string;
  name: string;
  fileName: string;
  type: string;
};

export function DownloadSuccess() {
  const params = useSearchParams();
  const slug = params.get("plugin") ?? "";
  const sessionId = params.get("session_id") ?? "";
  const [plugin, setPlugin] = useState<Plugin | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetch("/api/admin/plugins")
      .then((response) => response.json())
      .then((plugins: Plugin[]) => {
        const found = plugins.find((item) => item.slug === slug) ?? null;
        setPlugin(found);
        if (!found) return;
        fetch("/api/checkout/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pluginSlug: found.slug, sessionId })
        }).finally(() => setReady(true));
      });
  }, [sessionId, slug]);

  return (
    <main className="section-shell">
      <div className="nexo-container max-w-3xl">
        <div className="glass-panel rounded-[1.4rem] p-8 text-center">
          <CheckCircle2 className="mx-auto text-cyan-100" size={44} />
          <h1 className="mt-5 font-display text-5xl font-semibold">Plugin lié au compte</h1>
          <p className="nexo-muted mt-4 leading-8">
            {plugin ? `${plugin.name} est maintenant disponible dans ton centre de téléchargement.` : "Plugin introuvable."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {plugin && ready ? (
              <a href={`/api/download/${plugin.slug}`} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/35 bg-cyan-300/12 px-5 py-3 text-sm text-cyan-50">
                <Download size={16} />
                Télécharger maintenant
              </a>
            ) : null}
            <Link href="/download" className="rounded-xl border border-white/12 bg-white/[0.035] px-5 py-3 text-sm text-white/70">
              Centre de téléchargement
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
