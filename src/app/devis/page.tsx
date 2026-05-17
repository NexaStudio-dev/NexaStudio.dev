import type { Metadata } from "next";
import { QuoteForm } from "@/components/forms/quote-form";

export const metadata: Metadata = {
  title: "Devis — Plugin Minecraft, Bot Discord, FiveM ou Site Web",
  description:
    "Décris ton projet et reçois un devis détaillé : plugin Minecraft sur mesure, serveur complet, API, bot Discord, script FiveM ou site web. Réponse rapide, prix transparent, périmètre clair.",
  alternates: { canonical: "/devis" },
  openGraph: {
    title: "Demander un devis — NexaStudio",
    description: "Devis gratuit pour plugin Minecraft, bot Discord, script FiveM ou site web sur mesure.",
    url: "https://nexastudio.dev/devis"
  }
};

export default function DevisPage() {
  return (
    <main className="section-shell">
      <div className="nexo-container">
        <p className="nexo-kicker">Devis</p>
        <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold md:text-7xl">Explique ton projet, on te répond proprement.</h1>
        <p className="nexo-muted mt-5 max-w-2xl leading-8">
          Plus tu donnes de détails, plus le devis sera précis: fonctionnalités, plateformes, budget, délai, exemples et priorités.
        </p>
        <div className="mt-10">
          <QuoteForm />
        </div>
      </div>
    </main>
  );
}
