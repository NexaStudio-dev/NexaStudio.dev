"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, KeyRound, ServerCog } from "lucide-react";

function generatePassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*_-+=";
  const bytes = crypto.getRandomValues(new Uint32Array(24));
  return Array.from(bytes, (value) => chars[value % chars.length]).join("");
}

export default function SetupPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    fetch("/api/setup/status")
      .then((r) => r.json())
      .then((state: { installed: boolean }) => {
        if (state.installed) {
          router.replace("/admin");
        } else {
          setChecking(false);
        }
      })
      .catch(() => setChecking(false));
  }, [router]);

  if (checking) return null;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);

    const response = await fetch("/api/setup/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        siteName: form.get("siteName"),
        domain: form.get("domain"),
        adminName: form.get("adminName"),
        adminEmail: form.get("adminEmail"),
        adminPassword: form.get("adminPassword")
      })
    });

    const data = (await response.json()) as { error?: string };
    if (!response.ok) {
      setError(data.error ?? "Installation impossible.");
      return;
    }

    setDone(true);
    window.setTimeout(() => router.push("/admin"), 900);
  };

  return (
    <main className="section-shell min-h-screen">
      <div className="nexo-container max-w-4xl">
        <div className="glass-panel rounded-[1.4rem] p-6 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="nexo-kicker">NexaStudio setup wizard</p>
              <h1 className="mt-4 font-display text-5xl font-semibold md:text-7xl">Installation initiale</h1>
              <p className="nexo-muted mt-5 max-w-2xl leading-8">
                Configure le domaine, génère le premier compte administrateur et verrouille l’assistant après installation.
              </p>
            </div>
            <div className="grid h-16 w-16 place-items-center rounded-2xl border border-cyan-200/25 bg-cyan-300/10 text-cyan-100">
              {done ? <CheckCircle2 /> : <ServerCog />}
            </div>
          </div>

          <form onSubmit={submit} className="mt-10 grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm text-white/62">
                Nom du site
                <input name="siteName" defaultValue="NexoStudio" className="form-field" />
              </label>
              <label className="grid gap-2 text-sm text-white/62">
                Domaine
                <input name="domain" defaultValue="nexastudio.dev" className="form-field" />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm text-white/62">
                Nom admin
                <input required name="adminName" defaultValue="Admin" className="form-field" />
              </label>
              <label className="grid gap-2 text-sm text-white/62">
                Email admin
                <input required name="adminEmail" type="email" defaultValue="admin@nexastudio.dev" className="form-field" />
              </label>
            </div>

            <label className="grid gap-2 text-sm text-white/62">
              Mot de passe administrateur
              <div className="grid gap-3 md:grid-cols-[1fr_auto]">
                <input required name="adminPassword" minLength={10} value={password} onChange={(event) => setPassword(event.currentTarget.value)} className="form-field" />
                <button type="button" onClick={() => setPassword(generatePassword())} className="rounded-xl border border-white/12 bg-white/[0.035] px-5 py-3 text-sm text-white/70">
                  <KeyRound className="mr-2 inline" size={16} />
                  Générer
                </button>
              </div>
            </label>

            {error ? <div className="rounded-xl border border-red-200/20 bg-red-400/10 p-4 text-sm text-red-100">{error}</div> : null}
            {done ? <div className="rounded-xl border border-emerald-200/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">Installation terminée. Redirection...</div> : null}

            <button className="admin-primary-button w-fit">Terminer l’installation</button>
          </form>
        </div>
      </div>
    </main>
  );
}
