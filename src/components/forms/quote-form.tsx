"use client";

import { FormEvent, useEffect, useState } from "react";
import { MorphButton } from "@/components/ui/morph-button";

type Quote = {
  id: string;
  name: string;
  contact: string;
  projectType: string;
  budget: string;
  deadline: string;
  message: string;
  status: "Nouveau" | "En étude" | "Accepté" | "Refusé";
  createdAt: string;
};

const projectTypes = [
  "Plugin Minecraft",
  "Serveur Minecraft complet",
  "Sysadmin / infrastructure",
  "Site web sur mesure",
  "API custom",
  "Bot Discord",
  "Script FiveM",
  "Autre"
];

export function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [userContact, setUserContact] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data: { user?: { email?: string } }) => setUserContact(data.user?.email ?? ""))
      .catch(() => setUserContact(""));
  }, []);

  const submitQuote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const quote: Quote = {
      id: `NX-${Date.now().toString(36).toUpperCase()}`,
      name: String(form.get("name") ?? ""),
      contact: String(form.get("contact") ?? ""),
      projectType: String(form.get("projectType") ?? ""),
      budget: String(form.get("budget") ?? ""),
      deadline: String(form.get("deadline") ?? ""),
      message: String(form.get("message") ?? ""),
      status: "Nouveau",
      createdAt: new Date().toLocaleString("fr-FR")
    };

    const current = JSON.parse(window.localStorage.getItem("nexa-quotes") ?? "[]") as Quote[];
    window.localStorage.setItem("nexa-quotes", JSON.stringify([quote, ...current]));
    event.currentTarget.reset();
    setSent(true);
  };

  return (
    <form onSubmit={submitQuote} className="glass-panel grid gap-5 rounded-[1.4rem] p-6 md:p-8">
      {sent ? (
        <div className="rounded-xl border border-cyan-200/25 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-50">
          Devis envoyé. Il est disponible dans ton dashboard local.
        </div>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-white/62">
          Nom
          <input required name="name" className="form-field" placeholder="Ton nom ou pseudo" />
        </label>
        <label className="grid gap-2 text-sm text-white/62">
          Discord ou email
          <input required name="contact" defaultValue={userContact} className="form-field" placeholder="contact@nexastudio.dev" />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <label className="grid gap-2 text-sm text-white/62">
          Type de projet
          <select required name="projectType" className="form-field">
            <option value="">Choisir</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm text-white/62">
          Budget estimé
          <select required name="budget" className="form-field">
            <option value="">Choisir</option>
            <option>Moins de 100 €</option>
            <option>100 € - 300 €</option>
            <option>300 € - 800 €</option>
            <option>800 € et plus</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm text-white/62">
          Délai souhaité
          <input name="deadline" className="form-field" placeholder="Ex: 2 semaines" />
        </label>
      </div>

      <label className="grid gap-2 text-sm text-white/62">
        Détails du projet
        <textarea required name="message" rows={7} className="form-field resize-none" placeholder="Explique le besoin, les fonctionnalités, les exemples, les contraintes et ce qui est prioritaire." />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-white/46">En envoyant ce formulaire, tu acceptes d’être recontacté pour préciser le devis.</p>
        <MorphButton type="submit">Envoyer le devis</MorphButton>
      </div>
    </form>
  );
}
