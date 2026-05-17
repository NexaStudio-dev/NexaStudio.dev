"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { MorphButton } from "@/components/ui/morph-button";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const name = String(form.get("name") ?? "Utilisateur").trim() || "Utilisateur";

    if (!email.includes("@")) {
      setError("Entre un email valide.");
      return;
    }

    const response = await fetch(mode === "login" ? "/api/auth/login" : "/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password: String(form.get("password") ?? "") })
    });
    const data = (await response.json()) as { user?: { role: "user" | "staff" | "admin" }; error?: string };

    if (!response.ok || !data.user) {
      setError(data.error ?? "Connexion impossible.");
      return;
    }

    const user = data.user;
    router.push(user.role === "admin" ? "/admin" : user.role === "staff" ? "/staff" : "/dashboard");
    router.refresh();
  };

  return (
    <form onSubmit={submit} className="glass-panel mx-auto grid w-full max-w-xl gap-5 rounded-[1.4rem] p-6 md:p-8">
      {mode === "register" ? (
        <label className="grid gap-2 text-sm text-white/62">
          Nom
          <input required name="name" className="form-field" placeholder="Ton nom" />
        </label>
      ) : null}
      <label className="grid gap-2 text-sm text-white/62">
        Email
        <input required name="email" type="email" className="form-field" placeholder="toi@nexastudio.dev" />
      </label>
      <label className="grid gap-2 text-sm text-white/62">
        Mot de passe
        <input required name="password" type="password" className="form-field" placeholder="••••••••" />
      </label>
      {error ? <p className="text-sm text-red-300">{error}</p> : null}
      <MorphButton type="submit">{mode === "login" ? "Se connecter" : "Créer le compte"}</MorphButton>
      <p className="text-xs leading-6 text-white/42">
        Authentification locale de démonstration. Utilise admin@nexastudio.dev pour l’admin ou staff@nexastudio.dev pour l’espace staff.
      </p>
    </form>
  );
}
